// Which school's platform is shown. UEH is the default; VNU-USSH (Hanoi) runs the English for Hospitality pack.
// Switch with the button on the sign-in page / sidebar, or open the app with ?school=ussh (or ?school=ueh).
export const TENANTS = {
  ueh: { label: 'UEH University', short: 'UEH' },
  ussh: { label: 'VNU-USSH', short: 'USSH' },
};
const KEY = 'LMS_TENANT';
const fromUrl = new URLSearchParams(location.search).get('school');
if (fromUrl && TENANTS[fromUrl]) try { localStorage.setItem(KEY, fromUrl); } catch { /* ignore */ }
let saved = null;
try { saved = localStorage.getItem(KEY); } catch { /* storage unavailable */ }
export const TENANT = TENANTS[saved] ? saved : 'ueh';
document.documentElement.dataset.tenant = TENANT;

/** Reload the app as the other school (each school keeps its own demo data). */
export function switchTenant(t) {
  try { localStorage.setItem(KEY, t); } catch { /* ignore */ }
  location.href = `${location.pathname}#/login`;
  location.reload();
}
