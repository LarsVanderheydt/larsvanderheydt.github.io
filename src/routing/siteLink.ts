export const siteUrl = 'https://larsvanderheydt.github.io/';

const site = new URL(siteUrl);

// Published on this domain from another repository.
const storybookPath = /^\/storybook(\/|$)/;

/**
 * Whether a link leaves this website, so it opens in a new tab. Reads only the address, never `location`, so
 * localhost, Storybook and the live site give the same answer.
 */
export const isOtherSite = (href: string): boolean => {
    const { protocol, origin, pathname } = new URL(href, site);
    if (protocol !== 'https:' && protocol !== 'http:') return false;
    return origin !== site.origin || storybookPath.test(pathname);
};
