/** Buy Me a Coffee support link — used in settings, modals, and manifest fundingUrl. */
export const BMC_SLUG = "thanshi26";
export const BMC_URL = `https://buymeacoffee.com/${BMC_SLUG}`;

/**
 * Opens the Buy Me a Coffee page in the active window.
 */
export function openBuyMeACoffee(): void {
	activeWindow.open(BMC_URL, "_blank");
}
