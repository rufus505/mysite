# Yuma Eto — Personal Portfolio

**Curiosity → Knowledge → Creation**

興味を知識に、知識を制作へ。AI・プログラミング・数学・国際情勢など、気になったことを調べ、仕組みを理解し、自分の手で形にする過程を記録する個人ポートフォリオです。

🌐 **公開サイト:** https://mysite-rho-azure.vercel.app/  
🤖 **夢馬AI:** https://mysite-rho-azure.vercel.app/yumeuma-ai.html  
📦 **ソースコード:** https://github.com/rufus505/mysite

## Contents

| Page | URL | 内容 |
| --- | --- | --- |
| Home | `/` | ポートフォリオの概要と各ページへの案内 |
| About | `/about.html` | プロフィール、関心分野、制作への姿勢 |
| Projects | `/projects.html` | AI実験、Web制作、探究活動、SF世界観など |
| Human-like AI Research | `/projects/human-like-ai.html` | AIと人間の文章表現を比較する探究活動 |
| Troubleshooting | `/projects/troubleshooting.html` | 故障診断と原因の切り分けに関する学習・探究 |
| Research | `/research.html` | AIと人間の文章表現、AIと社会、国際情勢、数学・科学 |
| Learning | `/learning.html` | 学習プロセスと学習テーマ |
| Journal | `/journal.html` | 学びや制作を通じた気づき・考察 |
| Yumeuma AI | `/yumeuma-ai.html` | Hugging Face Spaces上のAIデモ |

## Features

- About / Projects / Research / Learning / Journalを独立したHTMLページとして構成
- ページごとのtitle、description、canonical、OGP、構造化データ
- 共通ナビゲーション、テーマ・言語設定
- ダーク／ライトテーマ、レスポンシブデザイン、アクセシビリティ対応
- Service Workerによる静的アセットのキャッシュ

## Portfolio AI — Data & Retrieval

- `portfolio-data.json` stores profile information, skills, projects, research topics, and journal notes as structured records.
- Each record is a small, independently retrievable content unit with an ID, type, category, title, summary, content, tags, technologies, status, and source URL.
- `portfolio-search.js` exposes the browser/Node-compatible `PortfolioSearch.search(data, query, options)` API.
- Japanese retrieval combines character bigram/trigram matching with field weighting, exact phrase matching, Latin acronym matching (e.g. TTR / LLM / SEO), and a small synonym dictionary.
- Search results include a relevance score, matched fields, and the original page URL so a future AI layer can cite the portfolio source.

### Search API

```js
const data = await PortfolioSearch.loadData('./portfolio-data.json');
const results = PortfolioSearch.search(data, 'AIの文章と人間の文章の違い', {
  limit: 3,
  threshold: 0.12
});
```

Run the Japanese retrieval relevance checks with Node.js:

```bash
node tests/portfolio-search.test.js
```

The search module is a retrieval layer only; it does not generate AI answers or send portfolio data to an external service.

## Tech Stack

HTML5 / CSS3 / JavaScript / Vercel / GitHub / Hugging Face Spaces

ビルドツールやフレームワークを使用しない静的サイトです。

## Project Structure

```text
mysite/
├── index.html       # ホーム
├── about.html       # プロフィール
├── projects.html    # 制作・プロジェクト
├── projects/
│   ├── human-like-ai.html     # 人間っぽいAI、AIっぽい人間！？
│   └── troubleshooting.html  # 故障診断と原因の切り分け
├── research.html    # 研究・関心
├── learning.html    # 学習
├── journal.html     # ジャーナル
├── yumeuma-ai.html  # 夢馬AI
├── yumeuma-ai.css   # 夢馬AI専用スタイル
├── style.css        # 共通スタイル（編集用）
├── style.min.css    # 共通スタイル（本番用）
├── script.js        # 共通UI制御
├── sw.js            # Service Worker
├── sitemap.xml      # 検索エンジン向けサイトマップ
├── robots.txt
├── favicon.png
└── ogp.svg
```

## SEO

各ページに固有のtitle、meta description、canonical URL、OGP、WebPage構造化データを設定。サイトマップにはホーム、5つの独立ページ、夢馬AIを登録しています。Google Search Consoleでサイト所有権を確認しています。

## Run Locally

```bash
git clone https://github.com/rufus505/mysite.git
cd mysite
python -m http.server 8000
```

ブラウザで http://localhost:8000/ を開きます。

## Deployment

`main` ブランチをVercelに接続し本番環境へ自動デプロイ。Pull RequestのブランチはPreview環境で確認します。

## License

現時点では、このリポジトリに個別のライセンスを設定していません。コードやコンテンツの再利用を希望する場合は、事前に確認してください。


## Portfolio AI — WebLLM & RAG

- `portfolio-ai.html` is the local AI navigator interface.
- `portfolio-ai.js` checks WebGPU, chooses a device-appropriate default model, loads WebLLM on demand, and connects generation to the retrieval layer.
- `portfolio-ai.worker.js` runs WebLLM inference in a dedicated Web Worker so generation does not block the page UI.
- `portfolio-rag.js` retrieves up to three relevant records through `PortfolioSearch` and builds grounded prompt context. The UI displays source links separately from generated text.
- WebLLM is loaded from the pinned `@mlc-ai/web-llm@0.2.89` ESM CDN build. Model weights are fetched from the MLC model registry and cached by WebLLM using the browser Cache API by default.
- Default model selection: Qwen2.5 0.5B for likely mobile devices, Qwen2.5 1.5B for desktop devices. Qwen2.5 3B is available as a manual high-resource option.
- WebGPU availability is checked with `navigator.gpu.requestAdapter()`. WebGPU support alone does not guarantee enough GPU memory or successful model initialization; errors are shown in the UI.
- If WebGPU is unavailable, the local chat is disabled. The rest of the portfolio remains available. No cloud inference fallback is configured.
- User prompts and retrieved portfolio records are passed to the local browser model; they are not sent to a hosted inference API. Model downloads still require network access.

### RAG test

Run both retrieval and prompt-context checks:

```bash
node tests/portfolio-search.test.js
node tests/portfolio-rag.test.js
```
