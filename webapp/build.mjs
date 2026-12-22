// docs/knowledge-howto.md を、アプリが読む webapp/agents-doc.js に変換する。
// 設計書やプロンプトを直したら `node webapp/build.mjs` を実行する。
import { readFileSync, writeFileSync } from "node:fs";
const md = readFileSync(new URL("../docs/knowledge-howto.md", import.meta.url), "utf8");
writeFileSync(new URL("./agents-doc.js", import.meta.url),
  "// 自動生成（build.mjs）。編集は docs/knowledge-howto.md で行う。\nwindow.AGENT_DOC = " + JSON.stringify(md.split("\n"), null, 0).replace(/","/g, '",\n"') + '.join("\\n");\n');
