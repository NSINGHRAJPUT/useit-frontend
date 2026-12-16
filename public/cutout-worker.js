/* U²-Net small, 320px RGB input. The first side output is the fused foreground mask. */
self.onmessage = async ({ data: { file, refine } }) => {
  try {
    const image = await createImageBitmap(file);
    const w = image.width,
      h = image.height;
    if (w * h > 24000000 || Math.max(w, h) > 8192)
      throw Error("Resize to 24 MP or less, with each side under 8192 pixels.");
    const canvas = new OffscreenCanvas(320, 320),
      ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0, 320, 320);
    const pixels = ctx.getImageData(0, 0, 320, 320),
      n = 320 * 320;
    const rgb = new Float32Array(3 * n);
    for (let c = 0; c < 3; c++)
      for (let i = 0; i < n; i++)
        rgb[c * n + i] =
          (pixels.data[i * 4 + c] / 255 - [0.485, 0.456, 0.406][c]) /
          [0.229, 0.224, 0.225][c];
    self.postMessage("Loading the cutout model…");
    importScripts("/ort.wasm.min.js");
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.wasmPaths = self.location.origin + "/";
    const session = await ort.InferenceSession.create("/u2netp.onnx", {
      executionProviders: ["wasm"],
    });
    self.postMessage("Separating the subject…");
    const out = await session.run({
      [session.inputNames[0]]: new ort.Tensor("float32", rgb, [1, 3, 320, 320]),
    });
    const mask = out[session.outputNames[0]].data;
    let lo = 1,
      hi = 0;
    for (const v of mask) {
      lo = Math.min(lo, v);
      hi = Math.max(hi, v);
    }
    if (!(hi - lo > 0.02))
      throw Error("No clear subject found. Try a photo with more contrast.");
    for (let i = 0; i < n; i++)
      pixels.data[i * 4 + 3] =
        (255 * ((mask[i] - lo) / (hi - lo) - 0.035)) / 0.93;
    ctx.putImageData(pixels, 0, 0);
    const dest = new OffscreenCanvas(w, h),
      d = dest.getContext("2d");

    d.imageSmoothingQuality = "high";
    d.drawImage(canvas, 0, 0, w, h);
    if (refine) {
      self.postMessage("Refining edges…");
      // Read overlapping strips so full-resolution photos do not need another full-size buffer.
      const radius = Math.ceil(Math.max(w, h) / 80),
        pad = Math.ceil(1.5 * radius);
      const strip = new OffscreenCanvas(w, 256 + 2 * pad),
        sc = strip.getContext("2d", { willReadFrequently: true });
      // Delay writes until the next strip has read its original overlap.
      let pending;
      for (let y = 0; y < h; y += 256) {
        const top = Math.max(0, y - pad),
          height = Math.min(h, y + 256 + pad) - top;
        const mask = d.getImageData(0, top, w, height);
        if (pending) pending();
        sc.clearRect(0, 0, w, height);
        sc.drawImage(image, 0, -top);
        const rgb = sc.getImageData(0, 0, w, height);
        mask.data.set(refineMatte(rgb.data, mask.data, w, height, radius));
        pending = () =>
          d.putImageData(mask, 0, top, 0, y - top, w, Math.min(256, h - y));
      }
      pending?.();
    }
    d.globalCompositeOperation = "source-in";
    d.drawImage(image, 0, 0);
    image.close();
    self.postMessage(await dest.convertToBlob({ type: "image/png" }));
  } catch (e) {
    console.error(e);
    self.postMessage({
      error: /^(Resize to|No clear)/.test(e.message)
        ? e.message
        : "Could not process this image. Try a smaller JPG or PNG in an updated browser and check your connection.",
    });
  }
};

// Estimate local foreground and background colours from confident neighbours.
// Return a soft matte, leaving weak or ambiguous colour evidence alone.
function refineMatte(rgb, mask, w, h, radius) {
  const out = new Uint8ClampedArray(mask);
  const offsets = [];
  for (const scale of [0.25, 0.5, 1, 1.5])
    for (let k = 0; k < 16; k++) {
      const angle = (k * Math.PI) / 8;
      offsets.push([
        Math.round(radius * scale * Math.cos(angle)),
        Math.round(radius * scale * Math.sin(angle)),
        1 / (0.5 + scale),
      ]);
    }
  for (let i = 0; i < w * h; i++) {
    const p = mask[4 * i + 3] / 255;
    if (p === 0 || p === 1) continue;
    const x = i % w,
      y = Math.floor(i / w);
    let fr = 0,
      fg = 0,
      fb = 0,
      fw = 0,
      br = 0,
      bg = 0,
      bb = 0,
      bw = 0;
    for (const [dx, dy, weight] of offsets) {
      if (x + dx < 0 || x + dx >= w || y + dy < 0 || y + dy >= h) continue;
      const j = 4 * (i + dy * w + dx);
      if (mask[j + 3] > 247) {
        fr += weight * rgb[j];
        fg += weight * rgb[j + 1];
        fb += weight * rgb[j + 2];
        fw += weight;
      } else if (mask[j + 3] < 8) {
        br += weight * rgb[j];
        bg += weight * rgb[j + 1];
        bb += weight * rgb[j + 2];
        bw += weight;
      }
    }
    if (fw < 1 || bw < 1) continue;
    br /= bw;
    bg /= bw;
    bb /= bw;
    const dr = fr / fw - br,
      dg = fg / fw - bg,
      db = fb / fw - bb;
    const r = rgb[4 * i] - br,
      g = rgb[4 * i + 1] - bg,
      b = rgb[4 * i + 2] - bb;
    const contrast = dr * dr + dg * dg + db * db;
    if (contrast < 900) continue;
    const alpha = Math.max(
      0,
      Math.min(1, (r * dr + g * dg + b * db) / contrast),
    );
    const residual =
      (r - alpha * dr) ** 2 + (g - alpha * dg) ** 2 + (b - alpha * db) ** 2;
    const confidence = contrast / (contrast + 2600 + 6 * residual);
    const mix = confidence * Math.min(0.95, 10 * p, 10 * (1 - p));
    out[4 * i + 3] = 255 * (p + mix * (alpha - p));
  }
  return out;
}
