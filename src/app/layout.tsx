import Script from "next/script";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/components/ui-system";
import { getRuntimePublicEnvScript } from "@/lib/public-env";
import {
  buildOrganizationJsonLd,
  buildSiteMetadata,
  buildWebsiteJsonLd,
  getSiteSettings,
} from "@/lib/seo";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildSiteMetadata(settings);
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSiteSettings();
  const organizationJsonLd = buildOrganizationJsonLd(settings);
  const websiteJsonLd = buildWebsiteJsonLd(settings);

  return (
    <html lang="en" className={`${GeistSans.className} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground premium-bg">
        <script
          dangerouslySetInnerHTML={{ __html: getRuntimePublicEnvScript() }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <ThemeProvider>
          <QueryProvider>{children}</QueryProvider>
        </ThemeProvider>
        <Script id="toolpin-analytics" strategy="afterInteractive">{`(() => {
  if (location.hostname !== 'www.toolpin.online' || document.getElementById('tp-metrics')) return;
  const id = 'G-SG2BYP8PT0';
  const key = 'tp-analytics-v1';
  const box = document.createElement('aside');
  box.id = 'tp-metrics';
  box.setAttribute('aria-label', 'Analytics preferences');
  box.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:9999;width:min(350px,calc(100vw - 24px));padding:16px;border:1px solid #64748b;border-radius:16px;color:white;background:#101828;box-shadow:0 8px 36px #0003;font:14px/1.5 system-ui';
  box.innerHTML = '<strong>Help improve ToolPin?</strong><p style="margin:6px 0 12px">Allow Google Analytics cookies to measure page visits and engagement? We exclude file contents and tool inputs. Either choice keeps all tools available. <a style="text-decoration:underline" href="/privacy-policy">Privacy policy</a></p>';
  const manage = document.createElement('button');
  manage.textContent = 'Analytics preferences';
  manage.style.cssText = 'display:block;margin:8px auto;padding:8px;font:13px system-ui;text-decoration:underline;cursor:pointer';
  manage.onclick = () => { box.hidden = false; box.querySelector('button').focus(); };
  document.body.append(box, manage);
  let choice = '';
  try { choice = localStorage.getItem(key); } catch {}
  let previous = '';
  let started = false;
  function tag() { window.dataLayer.push(arguments); }
  function view() {
    if (choice !== 'yes' || previous === location.pathname) return;
    let ref = '';
    try { ref = new URL(document.referrer).origin; } catch {}
    tag('event', 'page_view', {
      send_to: id, page_location: location.origin + location.pathname,
      page_title: location.pathname, page_referrer: previous ? location.origin + previous : ref
    });
    previous = location.pathname;
  }
  function apply() {
    box.hidden = !!choice;
    window['ga-disable-' + id] = choice !== 'yes';
    if (choice !== 'yes') {
      if (choice === 'no') {
        for (const name of ['_ga', '_ga_SG2BYP8PT0']) {
          for (const domain of ['', '; Domain=toolpin.online', '; Domain=www.toolpin.online']) {
            document.cookie = name + '=; Max-Age=0; Path=/' + domain;
          }
        }
      }
      previous = '';
      return;
    }
    if (!started) {
      started = true;
      window.dataLayer = window.dataLayer || [];
      // The Google tag already records the first load. Track subsequent app routes only.
      previous = location.pathname;
      tag('set', {page_location: location.origin + previous, page_title: previous,
        allow_google_signals: false, allow_ad_personalization_signals: false});
      tag('js', new Date());
      tag('config', id, {send_page_view:false, allow_google_signals:false,
        allow_ad_personalization_signals:false, page_location:location.origin + location.pathname,
        page_referrer:'', page_title:location.pathname});
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.append(script);
      new MutationObserver(view).observe(document.body, {childList:true, subtree:true});
      window.addEventListener('popstate', view);
    }
    view();
  }
  for (const value of ['no', 'yes']) {
    const button = document.createElement('button');
    button.textContent = value === 'yes' ? 'Allow analytics' : 'Decline';
    button.style.cssText = 'border-radius:8px;background:#fff;color:#101828;padding:9px 14px;margin:3px;cursor:pointer;font-weight:600';
    button.onclick = () => {
      choice = value;
      try { localStorage.setItem(key, choice); } catch {}
      apply();
    };
    box.append(button);
  }
  window.addEventListener('storage', e => { if (e.key === key) { choice = e.newValue || ''; apply(); } });
  apply();
})();`}</Script>
      </body>
    </html>
  );
}
