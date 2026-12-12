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
| Human-like AI Research (English) | `/projects/human-like-ai-en.html` | 英語版の研究ページ |
| Troubleshooting | `/projects/troubleshooting.html` | 故障診断と原因の切り分けに関する学習・探究 |
| Research | `/research.html` | AIと人間の文章表現、AIと社会、国際情勢、数学・科学 |
| Learning | `/learning.html` | 学習プロセスと学習テーマ |
| Journal | `/journal.html` | 学びや制作を通じた気づき・考察 |
| Yumeuma AI | `/yumeuma-ai.html` | Hugging Face Spaces上のAIデモ |
| Feedback | `/feedback.html` | Formspreeを利用したご意見・不具合報告フォーム |
| Feedback | `/feedback.html` | Formspreeを利用したご意見・不具合報告フォーム |

## Features

- About / Projects / Research / Learning / Journalを独立したHTMLページとして構成
- ページごとのtitle、description、canonical、OGP、構造化データ
- 共通ナビゲーション、テーマ・言語設定
- Command PaletteによるProjects・Research・Journalの横断検索
- ダーク／ライトテーマ、レスポンシブデザイン、アクセシビリティ対応
- Service Workerによる静的アセットのキャッシュ
- Formspreeによるフィードバック受付（ブラウザ・OS・参照元ページURL・送信日時を自動付加）
- Formspreeによるフィードバック受付（ブラウザ・OS・参照元ページURL・送信日時を自動付加）

### Command Paletteの使い方

Command Paletteは、サイト内のProjects・Research・Journalをまとめて検索するための共通インターフェースです。独立した検索ページではなく、各ページから呼び出して利用します。

- **開く:** `⌘ K`（Mac）または `Ctrl K`（Windows / Linux）、もしくはサイト内の検索ボタン
- **検索:** キーワードを入力すると、関連するコンテンツが一覧表示されます
- **絞り込み:** All / Projects / Research / Journalから検索対象を切り替えられます
- **移動:** ↑ / ↓キーで結果を選び、Enterキーでページを開きます
- **閉じる:** Escapeキー

検索結果は最大20件表示されます。旧 `/portfolio-search.html` へのアクセスはトップページへ転送されます。

## Search Engine — Data & Retrieval

Command Paletteの検索処理は、構造化データとブラウザ上で動作する検索エンジンで構成されています。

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

The Command Palette uses this retrieval-only engine. It does not load an LLM, use WebGPU, run inference workers, generate AI answers, or send search queries and portfolio data to an external service.

## Feedback Form Setup

`feedback.html` はFormspreeを利用します。公開前に [Formspree](https://formspree.io/) でフォームを作成し、発行されたエンドポイントを `feedback.js` の `FORMSPREE_ENDPOINT` に設定してください。初期状態の `YOUR_FORM_ID` のままでは送信できません。エンドポイントは公開情報として扱われるため、Formspree側で迷惑送信対策や通知先を設定してください。

送信時には、報告カテゴリー・タイトル・本文・任意の返信用メールアドレスに加え、ブラウザ名、OS名、参照元ページURL、送信日時を付加します。氏名や正確な位置情報は取得しません。ブラウザ・OSの判定はUser-Agent情報に基づく概略です。

## Feedback Form Setup

`feedback.html` はFormspreeを利用します。公開前に [Formspree](https://formspree.io/) でフォームを作成し、発行されたエンドポイントを `feedback.js` の `FORMSPREE_ENDPOINT` に設定してください。初期状態の `YOUR_FORM_ID` のままでは送信できません。Formspree側で通知先や迷惑送信対策も設定してください。

送信時には報告カテゴリー・タイトル・本文・任意の返信用メールアドレスに加え、ブラウザ名、OS名、参照元ページURL、送信日時を付加します。氏名や正確な位置情報は取得しません。ブラウザ・OSの判定はUser-Agent情報に基づく概略です。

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
│   ├── human-like-ai-en.html  # Human-like AI research (English)
│   └── troubleshooting.html  # 故障診断と原因の切り分け
├── research.html    # 研究・関心
├── learning.html    # 学習
├── journal.html     # ジャーナル
├── yumeuma-ai.html  # 夢馬AI
├── feedback.html    # フィードバック受付
├── feedback.css     # フィードバックページ専用スタイル
├── feedback.js      # Formspree送信・環境情報取得
├── feedback.html    # フィードバック受付
├── feedback.css     # フィードバックページ専用スタイル
├── feedback.js      # Formspree送信・環境情報取得
├── portfolio-data.json         # 検索対象データ
├── portfolio-search.js         # 日本語検索エンジン
├── command-palette.js          # 全ページ共通の検索UI
├── command-palette.css         # Command Palette専用スタイル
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

## CSS Minification

`style.css` を編集用のソースとして管理し、公開前に `style.min.css` を生成してHTMLから読み込みます。`style.css` を変更した場合は、次のコマンドで minified file を更新してからコミットしてください（Node.js / npm が必要です）。

```bash
npx --yes clean-css-cli -o style.min.css style.css
```

生成後は `style.min.css` の差分を確認し、ソースの変更が反映されていることを確かめます。

## SEO

各ページに固有のtitle、meta description、canonical URL、OGP、WebPage構造化データを設定。サイトマップにはホーム、各独立ページ、英語版研究ページ、プロジェクト詳細、夢馬AIを登録しています。旧Portfolio Search URLはトップページへ転送します。Google Search Consoleでサイト所有権を確認しています。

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
