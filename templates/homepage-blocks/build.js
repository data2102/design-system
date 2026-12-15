// node templates/homepage-blocks/build.js <쪽.json> [만들 html] → 기본은 json 옆에 같은 이름 .html
const fs = require("fs"), path = require("path"), { page } = require("./blocks.js");
const src = path.resolve(process.argv[2] || path.join(__dirname, "example.json"));
const out = path.resolve(process.argv[3] || src.replace(/\.json$/, ".html"));
fs.writeFileSync(out, page(JSON.parse(fs.readFileSync(src, "utf8"))));
console.log("만듦", out);
