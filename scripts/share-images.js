// Makes the 1200 x 630 picture that WhatsApp and Facebook show when someone
// shares a service page. It uses the cover photo of each service, so run
// `npm run images` after changing a cover in src/data/services.js.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { services } from "../src/data/services.js";

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public");
const size = { width: 1200, height: 630 };

await mkdir(path.join(publicDir, "og"), { recursive: true });

for (const { id, images } of services) {
  const [cover] = images;
  const [x, y] = cover.position.split(" ").map((value) => parseFloat(value) / 100);
  const photo = sharp(path.join(publicDir, cover.src));
  const { width, height } = await photo.metadata();
  const scale = Math.max(size.width / width, size.height / height);
  const scaled = { width: Math.ceil(width * scale), height: Math.ceil(height * scale) };

  await photo
    .resize(scaled)
    .extract({
      left: Math.round((scaled.width - size.width) * x),
      top: Math.round((scaled.height - size.height) * y),
      ...size,
    })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(publicDir, "og", `${id}.jpg`));
}
console.log(`Made ${services.length} share images`);
