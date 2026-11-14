const fs = require("fs");

// Ensure @pollar/react and @pollar/core compatibility with Next.js 16 SSR & PPR deterministic prerenders
const reactFiles = [
  "node_modules/@pollar/react/dist/index.mjs",
  "node_modules/@pollar/react/dist/index.js",
];

reactFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, "utf8");
    if (content.includes("useState(() => Date.now())")) {
      content = content.split("useState(() => Date.now())").join("useState(0)");
      fs.writeFileSync(file, content);
      console.log(`[postinstall] Patched ${file} for Next.js SSR`);
    }
  }
});

const coreFiles = [
  "node_modules/@pollar/core/dist/index.mjs",
  "node_modules/@pollar/core/dist/index.js",
];

coreFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, "utf8");
    if (content.includes("this._lastRequestAt = Date.now();")) {
      content = content.split("this._lastRequestAt = Date.now();").join("this._lastRequestAt = 0;");
      fs.writeFileSync(file, content);
      console.log(`[postinstall] Patched ${file} for Next.js SSR`);
    }
  }
});

