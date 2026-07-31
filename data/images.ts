/**
 * Static image imports.
 *
 * Kept separate from profile.ts so that the content file stays free of build
 * concerns. Importing the file (rather than referencing a URL string) lets
 * next/image read the real dimensions and generate a blur placeholder, which
 * is what keeps layout shift at zero.
 *
 * To swap a photograph: drop the new file into /public/images and change the
 * path below. Update the matching alt text, caption and credit in profile.ts.
 */
import heroImage from "@/public/images/hero-wind-ridge.jpg";
import perspectiveImage from "@/public/images/valley-mist.jpg";
/** Stands in the portrait column until Casper supplies a real photograph. */
import portraitStandInImage from "@/public/images/forest-ridge.jpg";

export { heroImage, perspectiveImage, portraitStandInImage };
