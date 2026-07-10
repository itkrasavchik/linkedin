import fs from "node:fs";
import path from "node:path";

/**
 * Auto-discovers candidate photos from /public/photos.
 *
 * Just drop a file named "<slug>.<ext>" (e.g. paul-kulinovich.jpeg) into
 * public/photos/ — no code change needed. Supported extensions below.
 *
 * Runs on the server at build/render time (reads the filesystem), so only
 * import this from Server Components.
 */
const PHOTOS_DIR = path.join(process.cwd(), "public", "photos");
const EXT_PRIORITY = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

function buildPhotoMap(): Record<string, string> {
  const map: Record<string, string> = {};
  let files: string[];
  try {
    files = fs.readdirSync(PHOTOS_DIR);
  } catch {
    return map;
  }

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!EXT_PRIORITY.includes(ext)) continue;
    // Normalise the file name to a slug: lowercase, "_"/spaces -> "-".
    // So "Egor_Zrobko.jpeg", "egor-zrobko.jpg", "Egor Zrobko.png" all match.
    const slug = path
      .basename(file, path.extname(file))
      .toLowerCase()
      .replace(/[\s_]+/g, "-");

    // If several files share a slug, keep the one with higher-priority ext.
    const existing = map[slug];
    if (existing) {
      const existingExt = path.extname(existing).toLowerCase();
      if (EXT_PRIORITY.indexOf(ext) >= EXT_PRIORITY.indexOf(existingExt)) continue;
    }
    map[slug] = `/photos/${file}`;
  }

  return map;
}

const photoMap = buildPhotoMap();

/** Returns the public URL of a candidate's photo, or null if none exists. */
export function photoForSlug(slug: string): string | null {
  return photoMap[slug.toLowerCase()] ?? null;
}
