# Knowledge / How to

購買・ソーシング業務の相談に答える5つのエージェント（No.54〜58）の設計書と、それを試すWebアプリのサンプルです。

- `docs/knowledge-howto.md`：5つの設計書を1つにまとめたもの
- `webapp/index.html`：Webアプリ。ブラウザで開くと、用意したサンプル回答と台帳の検索を試せます
- `webapp/data.js`：架空のサンプルデータ（案件、文書台帳、同義語、サンプル回答）
- `webapp/build.mjs`：設計書を直したあとに `node webapp/build.mjs` で反映します

自由な質問へのAIの回答は、claude.ai のアーティファクトとして開いたときだけ動きます。
