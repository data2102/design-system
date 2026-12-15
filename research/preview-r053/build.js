// node research/preview-r053/build.js <쪽.json> → 같은 폴더에 같은 이름 .html
const fs = require("fs"), path = require("path"), { page } = require("./blocks.js");
const src = path.resolve(process.argv[2] || path.join(__dirname, "page.json"));
const out = src.replace(/\.json$/, ".html");
fs.writeFileSync(out, page(JSON.parse(fs.readFileSync(src, "utf8"))));
console.log("만듦", out);
