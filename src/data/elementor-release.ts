// The monthly Elementor Pro release shown on /elementor-pro/ (ElementorDownload.astro).
// Each month: set the month, the Elementor Pro version and required free Elementor version read
// from the new zip's elementor-pro.php, its size, and the direct link to the hosted, unmodified
// zip. Then change the month in the article's title, seoTitle and description, update its
// `updated` date and rewrite the "Elementor Pro update news" section from the official changelogs.
export const elementorRelease = {
  month: 'January 2027',
  /** Elementor Pro version inside the hosted zip, e.g. '4.4.4'. Empty shows "Latest Elementor Pro". */
  proVersion: '4.4.4',
  /** Lowest free Elementor version the Pro release accepts (ELEMENTOR_PRO_REQUIRED_CORE_VERSION). */
  requiredCore: '4.2',
  /** Size of the zip, shown beside the button. */
  size: '3.5 MB',
  /** Direct download link to the hosted GPL zip (Google Drive's usercontent link, so the file
   *  downloads without opening Drive). Empty disables the download button. */
  downloadUrl:
    'https://drive.usercontent.google.com/download?id=10m-wZxRZd8jxs5vCy5ZudbMGfhJpbG0_&export=download',
  /** Requirements from the free Elementor plugin, which Pro needs. */
  wordpress: '6.8',
  php: '7.4',
  /** WhatsApp number in international format, digits only. */
  whatsapp: '2349164789800',
};
