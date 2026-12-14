// Institution branding. Change this file (and css/tokens.css) to rebrand or onboard another campus.
// One entry per school; js/tenant.js picks which one is shown.
import { TENANT } from './tenant.js';

const BRANDS = {
  ueh: {
    institution: 'UEH University',
    shortName: 'UEH',
    product: 'UEH Learning',
    tagline: 'Learning management & academic operations',
    // To use the official logo: save it as assets/ueh-logo.png and set logoSrc to that path.
    // While null, a text wordmark in the brand colours is shown.
    logoSrc: null,
    wordmark: 'UNIVERSITY', // small line under the short name in the text logo
    storageKey: 'UEH_LMS_STATE_V7', // bump when the seed content changes
  },
  ussh: {
    institution: 'VNU University of Social Sciences and Humanities (VNU-USSH)',
    shortName: 'USSH',
    product: 'USSH Learning',
    tagline: 'English for Hospitality, learning management & academic operations',
    wordmark: 'VNU HANOI',
    logoSrc: null,
    storageKey: 'USSH_LMS_STATE_V1', // bump when the seed content changes
  },
};
export const BRAND = BRANDS[TENANT];
