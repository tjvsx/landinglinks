/**
 * Homepage content for tjv.sx.
 *
 * Add, remove, or reorder `links`. Each entry needs a `label` and an `href`.
 * `handle` is the short public name shown on the right of the row.
 * Icons are picked from the label: X, YouTube, Instagram, GitHub, LinkedIn.
 * Any other label gets a simple arrow.
 *
 * Photo file: static/avatar.jpg
 */

export type ProfileLink = {
	label: string;
	href: string;
	handle?: string;
};

export const profile = {
	name: 'TJ VanSlooten',
	avatar: '/avatar.jpg',
	avatarAlt: 'TJ VanSlooten',
	bio: 'Entrepreneur & builder in Grand Rapids, MI. Director & Co\u2011Owner of Grand Rapids SC, youth soccer coach at PASS\u00A0FC, real estate & AI-native workflows.'
};

const x: ProfileLink = {
	label: 'X',
	handle: '@tjvsx',
	href: 'https://x.com/tjvsx'
};

export const links: ProfileLink[] = [
	x,
	{
		label: 'YouTube',
		handle: '@tjvsx',
		href: 'https://www.youtube.com/@tjvsx'
	},
	{
		label: 'Instagram',
		handle: '@tjvanslooten',
		href: 'https://www.instagram.com/tjvanslooten'
	},
	{
		label: 'GitHub',
		handle: '@tjvsx',
		href: 'https://github.com/tjvsx'
	}
];

/** Shown on /privacy. Contact stays on the public X profile — no private email. */
export const privacy = {
	effectiveDate: 'December 13, 2026',
	contactLabel: x.handle ?? '@tjvsx',
	contactHref: x.href
};
