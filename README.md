# Yuma Eto — Personal Portfolio

**Curiosity → Knowledge → Creation**

興味を知識に、知識を制作へ。  
AI・プログラミング・数学・国際情勢など、気になったことを調べ、仕組みを理解し、自分の手で形にする過程を記録する個人ポートフォリオです。

🌐 **公開サイト:** https://rufus505.github.io/mysite/  
📦 **GitHub:** https://github.com/rufus505/mysite

---

## About

このサイトは、学習・研究・制作の記録をまとめるために制作しています。

完成した成果物だけでなく、興味を持ったきっかけ、試行錯誤、学んだこと、今後取り組みたいことも掲載し、継続的に更新していくことを目指しています。

## Contents

| Section | 内容 |
| --- | --- |
| **About** | 制作者の関心分野や、このサイトで大切にしている考え方 |
| **Projects** | AIモデルの実験、Web制作、探究活動、SF世界観づくりなど |
| **Research & Interests** | AIと社会、国際情勢・安全保障、数学・科学などの研究テーマ |
| **Learning** | 問いを立て、調べ、試し、記録・改善する学習プロセス |
| **Journal** | 学習や制作を通じて得た気づき・考察 |
| **Contact** | GitHubプロフィールへのリンク |

## Features

- Hugging Face Spaces（Gradio API）と連携した夢馬AIチャット
- Qwen2.5-3B-Instructを利用したAIデモページ（`yumeuma-ai.html`）

- ダークテーマ／ライトテーマの切り替え
- 選択したテーマのブラウザ内保存
- PC・タブレット・スマートフォンに対応したレスポンシブデザイン
- スクロールに合わせた控えめな表示アニメーション
- モバイル向けナビゲーションメニュー
- キーボード操作を考慮したフォーカス表示と本文スキップリンク
- OSの「視差効果を減らす」設定に応じたアニメーション制御

## Tech Stack

- **HTML5** — ページの構造・コンテンツ
- **CSS3** — レイアウト、配色、レスポンシブ対応、アニメーション
- **JavaScript** — テーマ切り替え、ナビゲーション、スクロール演出
- **GitHub Pages** — 静的Webサイトのホスティング

外部のビルドツールやフレームワークを使わず、HTML・CSS・JavaScriptを中心に構成した静的サイトです。

## Project Structure

```text
mysite/
├── index.html       # ページ構造・メタ情報・構造化データ
├── yumeuma-ai.html  # 夢馬AIチャットページ
├── yumeuma-ai.css   # 夢馬AIページのデザイン
├── yumeuma-ai.js    # Gradio API接続・チャット処理
├── style.css        # デザイン・レスポンシブ対応
├── script.js        # テーマ切り替え・言語切り替え・UI制御
├── favicon.png      # サイトアイコン
├── ogp.svg          # SNS共有用画像
├── robots.txt       # クローラー向けの巡回ルール・サイトマップ案内
├── sitemap.xml      # 検索エンジン向けサイトマップ
└── README.md        # プロジェクトの説明
```

## SEO

- ページタイトルとメタディスクリプションを設定
- canonical URLで正規URLを明示
- OGP・X Cardの共有情報を設定
- JSON-LDでWebSiteとPersonの基本情報を記述
- `robots.txt` でサイトマップの場所を案内
- `sitemap.xml` に公開中のトップページを登録

夢馬AIの独立ページもサイトマップに登録しています。

## Run Locally

このサイトは静的サイトなので、ビルドやパッケージのインストールは必要ありません。

1. このリポジトリをクローンします。

   ```bash
   git clone https://github.com/rufus505/mysite.git
   ```

2. `mysite` ディレクトリを開きます。
3. `index.html` をブラウザで開くと、サイトを確認できます。

## Deployment

GitHub Pagesを利用して公開しています。リポジトリの設定で公開元に指定したブランチ・ディレクトリへ変更を反映すると、サイトに反映されます。

公開先: https://rufus505.github.io/mysite/

## Future Improvements

このサイトは制作・学習とともに改善していく予定です。

- プロジェクトごとの詳細ページや制作記録の追加
- 学習・研究の進捗を分かりやすく表示
- 実際に動かせるデモや成果物へのリンクの追加
- 情報設計、アクセシビリティ、表示速度の継続的な改善

## License

現時点では、このリポジトリに個別のライセンスを設定していません。コードやコンテンツの再利用を希望する場合は、事前に確認してください。
