// Small colour helpers shared by every theme build and check. No dependencies.

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const alphaOf = (hex) => (hex.length === 9 ? parseInt(hex.slice(7, 9), 16) / 255 : 1);
const toHex = (values) => `#${values.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/** `hex` at `percent` opacity. 100 stays a plain six-digit colour. */
function alpha(hex, percent) {
	const solid = hex.slice(0, 7);
	return percent >= 100 ? solid : solid + Math.round((percent / 100) * 255).toString(16).padStart(2, "0");
}

/** `percent` of `b` mixed into `a`. */
function mix(a, b, percent) {
	const to = channels(b);
	return toHex(channels(a).map((v, i) => v + ((to[i] - v) * percent) / 100));
}

/** The solid colour that `top` shows when it lies on the solid colour `ground`. */
const over = (top, ground) => mix(ground, top, alphaOf(top) * 100);

function luminance(hex) {
	const [r, g, b] = channels(hex).map((v) => {
		const c = v / 255;
		return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast of `text` on `ground`; a translucent `text` is flattened first. */
function contrast(text, ground) {
	const [hi, lo] = [luminance(over(text, ground)), luminance(ground)].sort((a, b) => b - a);
	return (hi + 0.05) / (lo + 0.05);
}

module.exports = { alpha, contrast, over };
