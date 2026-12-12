/**
 * V110 — GA4 measurement, opt-in by build constant.
 *
 * The site ships with NO analytics (nothing loads, no cookies, no network
 * call) because the Measurement ID belongs to the owner's Google account
 * and cannot be invented. To enable measurement:
 *
 *   1. Create a GA4 property → Web stream → copy the Measurement ID
 *      (form "G-XXXXXXXXXX").
 *   2. Set it in GA_MEASUREMENT_ID below and rebuild/redeploy.
 *
 * IP anonymisation is enabled; there is no consent banner on the site, so
 * if EU traffic matters, pair this with a consent management tool.
 */
import { GA_MEASUREMENT_ID } from './analytics-config';

export function Analytics() {
  if (!GA_MEASUREMENT_ID) return null;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
      <script
        dangerouslySetInnerHTML={{
          __html:
            "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}" +
            `gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}',{'anonymize_ip':true});`,
        }}
      />
    </>
  );
}
