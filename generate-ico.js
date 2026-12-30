// generate-ico.js
import fs from "fs";
import pngToIco from "png-to-ico";
import sharp from "sharp";

// ICO entries are stored uncompressed, so keep to the small sizes browsers use.
// Larger icons are served as PNG (favicon-192.png, favicon-512.png).
const sizes = [16, 32, 48];

Promise.all(
    sizes.map(size => sharp("public/favicon-512.png").resize(size, size).png().toBuffer())
).then(pngToIco).then(buf => {
    fs.writeFileSync("public/favicon.ico", buf);
    console.log("✅ favicon.ico created");
});
