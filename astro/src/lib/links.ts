/**
 * Demo only: the "All Astro Themes" badge. It shows only when
 * PUBLIC_STORE_BADGE=true (set in the demo's Vercel project). Your copy ships
 * without it.
 */
export const STORE = {
  show: import.meta.env.PUBLIC_STORE_BADGE === 'true',
  href: 'https://buy.polar.sh/polar_cl_C7mCmNfCQK9xTynrq5u0t4I4CpMoRc5tN5UCB3mx56l?utm_source=astro-demo&utm_medium=badge&utm_campaign=fidus',
  label: 'All Astro Themes',
};
