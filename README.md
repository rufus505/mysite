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
