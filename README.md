# Yuma Eto — Personal Portfolio

**Curiosity → Knowledge → Creation**

興味を知識に、知識を制作へ。AI・プログラミング・数学・国際情勢など、気になったことを調べ、仕組みを理解し、自分の手で形にする過程を記録する個人ポートフォリオです。

- **公開サイト:** https://mysite-rho-azure.vercel.app/
- **夢馬AI:** https://mysite-rho-azure.vercel.app/yumeuma-ai.html
- **ソースコード:** https://github.com/rufus505/mysite

## Contents

| Page | URL | 内容 |
| --- | --- | --- |
| Home | `/` | ポートフォリオの概要と各ページへの案内 |
| About | `/about.html` | プロフィール、関心分野、制作への姿勢 |
| Projects | `/projects.html` | AI実験、Web制作、探究活動、Gamesコレクションなど |
| Games | `/games.html` | ECHOES OF THE ABYSSとCRYSTAL FACTORYをまとめたゲーム作品一覧 |
| Games (English) | `/games-en.html` | Gamesコレクションページの英語版 |
| Personal Website | `/projects/personal-website.html` | ポートフォリオの開発環境、使用ツール、開発ワークフロー |
| Personal Website (English) | `/projects/personal-website-en.html` | Personal Website詳細ページの英語版 |
| Human-like AI Research | `/projects/human-like-ai.html` | AIと人間の文章表現を比較する探究活動 |
| Human-like AI Research (English) | `/projects/human-like-ai-en.html` | 上記研究ページの英語版 |
| Troubleshooting | `/projects/troubleshooting.html` | 故障診断と原因の切り分けに関する学習・探究 |
| ECHOES OF THE ABYSS | `/projects/echoes-of-the-abyss.html` | 2Dドット絵の探索型RPGの企画・開発記録 |
| ECHOES OF THE ABYSS (English) | `/projects/echoes-of-the-abyss-en.html` | ECHOES OF THE ABYSS詳細ページの英語版 |
| CRYSTAL FACTORY | `/projects/crystal-factory.html` | クリスタル採掘・自動生産・進化・バッジ収集を備えたブラウザゲーム |
| CRYSTAL FACTORY (English) | `/projects/crystal-factory-en.html` | CRYSTAL FACTORY詳細ページの英語版 |
| Research | `/research.html` | AIと社会、国際情勢、数学・科学など |
| Learning | `/learning.html` | 学習プロセスと学習テーマ |
| Journal | `/journal.html` | 学びや制作を通じた気づき・考察 |
| AI to Search — Development Journal | `/journal/ai-to-search.html` | Portfolio AI構想、WebLLM・RAGの検証、独自検索エンジンへの方針転換を記録した記事 |
| Yumeuma AI | `/yumeuma-ai.html` | Hugging Face Spaces上のAIデモ |
| Feedback | `/feedback.html` | ご意見・ご感想・不具合報告フォーム |

## Features

### Site experience
- About / Projects / Research / Learning / Journalを独立したページとして構成
- 共通ナビゲーション、ライト／ダークのSite Theme、日本語／英語の表示切り替え
- Settingsで選択した言語をLocalStorageに保存し、対応する日本語版・英語版ページへ移動
- 対応する詳細ページを開いたときも、保存済みの言語設定に合わせて表示
- レスポンシブデザインとキーボード操作・アクセシビリティへの配慮
- Service Workerによる静的アセットのキャッシュと、オフライン時のHTMLフォールバック

### Journal Article — AI to Search

「AIを目指して、検索にたどり着くまで」は、ポートフォリオ専用AIの構想から、WebLLM・RAGの実装検証、独自クライアントサイド検索への方針転換、Command Paletteへの統合までを振り返る開発記録です。

- **記事:** [AIを目指して、検索にたどり着くまで](/journal/ai-to-search.html)
- WebLLMによる生成処理は正常に完了せず、エラーの根本原因は特定できていません。
- RAGの検索部分では文字N-gramなどによる語彙的検索を使用しており、Embeddingモデルやベクトルデータベースによるベクトル検索とは区別しています。
- 記事はサイト右上のSettingsで選択した日本語／英語に連動して表示されます。

### Command Palette

Projects・Research・Journalを横断検索する、サイト共通の検索インターフェースです。独立した検索ページではなく、各ページから呼び出して利用します。

- **開く:** `⌘ K`（Mac）または `Ctrl K`（Windows / Linux）、またはナビゲーション内の検索ボタン
- **検索対象:** All / Projects / Research / Journal
- **操作:** ↑ / ↓キーで選択、Enterキーでページを開く、Escapeキーで閉じる
- **表示件数:** 最大20件

旧 `/portfolio-search.html` へのアクセスはトップページへ転送されます。

### Games Collection

ゲーム作品をまとめて紹介する一覧ページです。Projectsからは個々のゲームカードを分けて掲載せず、Gamesへの案内カードを通じてアクセスします。

- 日本語版 `/games.html` と英語版 `/games-en.html` を用意しています。
- 現在、次の2作品を掲載しています。
  - **ECHOES OF THE ABYSS:** 古代文明とSF要素が交差する2Dドット絵の探索型RPG。
  - **CRYSTAL FACTORY:** クリスタル採掘と自動生産を楽しむピクセルアートのインクリメンタル・クリッカーゲーム。
- 各作品の詳細ページとゲーム本体へのリンクを維持しています。

### ECHOES OF THE ABYSS

2Dドット絵の探索型RPG「ECHOES OF THE ABYSS」の紹介ページです。

- 日本語版・英語版の2ページを用意しています。
- ゲームの概要、ジャンル、制作方針、開発状況、使用技術を掲載しています。
- ゲーム画面は大きなスクリーンショットギャラリーで表示し、矢印・ドットナビゲーション・スワイプ操作で切り替えられます。
- スクリーンショットは `assets/echoes/` に配置しています。
- ゲーム本体は別リポジトリで開発しており、このサイトでは作品紹介を掲載しています。

### CRYSTAL FACTORY

Phaser 3・JavaScript・Viteで開発した、ピクセルアートのブラウザ向けインクリメンタル・クリッカーゲームです。

- 日本語版・英語版の詳細ページを用意しています。
- クリスタルの手動採掘、自動生産施設、アップグレード、セーブ・ロード、最大12時間のオフライン報酬を実装しています。
- 累計獲得クリスタル数に応じて結晶の外観が5段階に進化します。
- 累計獲得数のマイルストーンで5種類の実績バッジを獲得できます。未獲得バッジは黒いシルエット、獲得済みバッジは本来の色で表示します。
- バッジは累計獲得数を基準に解除され、クリスタルを消費しても獲得状態は失われません。
- ゲームの進行状況はブラウザの `localStorage` に保存され、現在クラウド同期には対応していません。
- [ゲームをプレイ](https://crystal-factory.vercel.app/) / [GitHubリポジトリ](https://github.com/rufus505/crystal-factory)

### Reading Experience

Projects・Research・Journalおよび各詳細ページで利用できる読書支援機能です。右上のSettingsパネルから設定できます。

| 設定 | 選択肢 |
| --- | --- |
| Font Size | Small / Standard / Large / Extra Large |
| Line Height | Compact / Standard / Relaxed |
| Content Width | Narrow / Standard / Wide |
| Reading Theme | Default / Light / Dark / Sepia |

- Reading ThemeのDefaultは、サイト全体のSite Themeに従います。Reading ThemeとSite Themeは独立して設定できます。
- 設定はLocalStorageに保存され、対応ページ間で共通して適用されます。
- 日本語／英語の表示に対応しています。

### Reading Progress

- 対象ページの上端に読書進捗バーを表示します。
- 現在のスクロール位置に合わせて進捗を表示し、記事を上方向へ読み戻すとバーも連動して短くなります。
- ページごとの現在の進捗をLocalStorageへ保存します。
- 画面サイズや本文の高さの変化にも追従します。

### Contact

- **Feedback:** [Feedbackページ](https://mysite-rho-azure.vercel.app/feedback.html) から、サイトへのご意見・ご感想、機能提案、不具合報告を送信できます。Formspreeを利用しています。
- **GitHub:** [GitHub Profile](https://github.com/rufus505) で制作物やソースコードを公開しています。

Feedbackページでは、不具合が起きたページのURLや、操作・発生状況を詳しく記入できます。ブラウザ名、OS名、参照元ページURL、送信日時は送信時に自動付加されます。氏名や正確な位置情報は取得しません。返信用メールアドレスの入力は任意です。

## Search Engine — Data & Retrieval

Command Paletteの検索処理は、構造化データとブラウザ上で動作する検索エンジンで構成されています。

- `portfolio-data.json` にプロフィール、スキル、Projects、Research、Journalの情報を構造化して保存します。
- 各レコードはID、種類、カテゴリ、タイトル、概要、本文、タグ、技術要素、ステータス、参照URLなどを持ちます。
- `portfolio-search.js` は、ブラウザ／Node.jsの両方で利用できる `PortfolioSearch.search(data, query, options)` APIを提供します。
- 日本語検索では文字bigram／trigram、フィールドごとの重み付け、完全一致、英字略語、同義語辞書などを組み合わせます。
- 検索結果には関連度スコア、一致したフィールド、元ページのURLが含まれます。

### Search API

```js
const data = await PortfolioSearch.loadData('./portfolio-data.json');

const results = PortfolioSearch.search(data, 'AIの文章と人間の文章の違い', {
  limit: 3,
  threshold: 0.12
});
```

検索精度のテストはNode.jsで実行できます。

```bash
node tests/portfolio-search.test.js
```

Command Paletteは検索専用エンジンを使用します。LLMの読み込み、WebGPUによる推論、生成AIへの検索クエリ送信は行いません。検索データと検索処理はブラウザ内で利用されます。

## Tech Stack & Tools

### Core technologies
- **Frontend:** HTML5 / CSS3 / Vanilla JavaScript
- **Data:** JSON
- **Search:** JavaScriptによるクライアントサイド検索
- **Hosting:** Vercel
- **Source Control:** GitHub

### Development tools and workflow
- **ChatGPT:** 機能の企画、要件整理、コード生成・修正、不具合調査、ドキュメント作成など、開発工程全体の支援
- **GitHub:** ソースコード管理、ブランチ運用、Pull Requestによる変更確認・統合
- **Vercel:** Webサイトのホスティング、本番・Previewデプロイ
- **Firecrawl:** ChatGPTと連携したWebページの取得・調査
- **OpenSEO:** ChatGPTと連携したキーワード・検索表示などのSEO分析
- **GitHub Actions:** 内部リンクチェックなどの自動化

### External services and AI integration
- **Formspree:** フィードバックフォームの受付
- **Hugging Face Spaces:** 夢馬AIの実行・公開環境
- **Gradio:** 夢馬AIのチャットインターフェース
- **Qwen2.5-3B-Instruct:** 夢馬AIで使用している言語モデル
- **Google Search Console:** サイト所有権の確認、サイトマップ送信、検索インデックス状況の確認
- **Google Fonts:** Webフォント

### Development workflow

1. **Planning:** ChatGPTを活用して目的、要件、画面構成、実装方針を整理
2. **Implementation:** HTML・CSS・JavaScriptでページや機能を実装
3. **Version control:** GitHubで変更を管理し、Pull Requestで差分を確認
4. **Preview:** Vercel Previewで変更内容を確認
5. **Deployment:** mainブランチへの統合後、Vercelで本番環境へデプロイ
6. **Maintenance:** 動作確認、SEO改善、機能追加を継続

ビルドツールやフロントエンドフレームワークを使用しない静的サイトです。

## Project Structure

```text
mysite/
├── index.html
├── about.html
├── projects.html
├── games.html
├── games-en.html
├── projects/
│   ├── personal-website.html
│   ├── personal-website-en.html
│   ├── human-like-ai.html
│   ├── human-like-ai-en.html
│   ├── echoes-of-the-abyss.html
│   ├── echoes-of-the-abyss-en.html
│   ├── crystal-factory.html
│   ├── crystal-factory-en.html
│   └── troubleshooting.html
├── research.html
├── learning.html
├── journal.html
├── yumeuma-ai.html
├── feedback.html
├── feedback.css
├── feedback.js
├── portfolio-data.json
├── portfolio-search.js
├── command-palette.js
├── command-palette.css
├── reading-settings.js
├── reading-settings.css
├── reading-progress.js
├── reading-progress.css
├── yumeuma-ai.css
├── style.css
├── style.min.css
├── script.js
├── sw.js
├── sitemap.xml
├── robots.txt
├── favicon.png
└── ogp.svg
```

## CSS Minification

`style.css` を編集用のソースとして管理し、公開用には `style.min.css` を読み込みます。 `style.css` を変更した場合は、Node.js / npmを利用して次のコマンドで圧縮ファイルを更新してください。

```bash
npx --yes clean-css-cli -o style.min.css style.css
```

生成後は `style.min.css` の差分を確認し、ソースの変更が反映されていることを確かめてください。

## SEO

各ページに固有のtitle、meta description、canonical URL、OGPなどを設定しています。日本語版・英語版の対応ページにはhreflangを設定しています。サイトマップにはホーム、独立ページ、言語別の詳細ページ、夢馬AIなどを登録しています。Google Search Consoleでサイト所有権を確認し、サイトマップを送信しています。

## Run Locally

```bash
git clone https://github.com/rufus505/mysite.git
cd mysite
python -m http.server 8000
```

ブラウザで http://localhost:8000/ を開きます。

## Deployment

`main` ブランチをVercelに接続し、本番環境へ自動デプロイします。Pull RequestのブランチはPreview環境で確認できます。

GitHubはソースコード管理に使用し、公開サイトのホスティングはVercelに統一しています。

## License

現時点では、このリポジトリに個別のライセンスを設定していません。コードやコンテンツの再利用を希望する場合は、事前に確認してください。
