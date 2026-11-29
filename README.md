# Yuma Eto — Personal Portfolio

**Curiosity → Knowledge → Creation**

興味を知識に、知識を制作へ。  
AI・プログラミング・数学・国際情勢など、気になったことを調べ、仕組みを理解し、自分の手で形にする過程を記録する個人ポートフォリオです。

🌐 **公開サイト:** https://mysite-rho-azure.vercel.app/  
🤖 **夢馬AI:** https://mysite-rho-azure.vercel.app/yumeuma-ai.html  
📦 **ソースコード:** https://github.com/rufus505/mysite

---

## About

このサイトは、学習・研究・制作の記録をまとめるために制作しています。

完成した成果物だけでなく、興味を持ったきっかけ、試行錯誤、学んだこと、今後取り組みたいことも掲載し、継続的に更新していくことを目指しています。

## Contents

| Section | 内容 |
| --- | --- |
| **About** | 制作者の関心分野や、このサイトで大切にしている考え方 |
| **Projects** | AIモデルの実験、夢馬AIの公開、Web制作、探究活動、SF世界観づくりなど |
| **Research & Interests** | AIと社会、国際情勢・安全保障、数学・科学などの研究テーマ |
| **Learning** | 問いを立て、調べ、試し、記録・改善する学習プロセス |
| **Journal** | 学習や制作を通じて得た気づき・考察 |
| **Contact** | GitHubプロフィールへのリンク |

## Features

- ダークテーマ／ライトテーマの切り替え
- 選択したテーマのブラウザ内保存
- PC・タブレット・スマートフォンに対応したレスポンシブデザイン
- スクロールに合わせた控えめな表示アニメーション
- モバイル向けナビゲーションメニュー
- キーボード操作を考慮したフォーカス表示と本文スキップリンク
- OSの「視差効果を減らす」設定に応じたアニメーション制御
- Hugging Face Spacesで公開した夢馬AIを専用ページに埋め込み

## Tech Stack

| Technology | 用途 |
| --- | --- |
| **HTML5** | ページの構造・コンテンツ |
| **CSS3** | レイアウト、配色、レスポンシブ対応、アニメーション |
| **JavaScript** | テーマ切り替え、ナビゲーション、スクロール演出など |
| **Vercel** | Webサイトのホスティング・公開 |
| **Hugging Face Spaces** | 夢馬AI（Gradioアプリ）のホスティング |
| **GitHub** | ソースコード管理・変更履歴 |

このWebサイトは、外部のビルドツールやフレームワークを使わず、HTML・CSS・JavaScriptを中心に構成した静的サイトです。夢馬AI本体はGradioアプリとしてHugging Face Spacesで動作し、Webサイト内の専用ページから利用できます。

## Project Structure

```text
mysite/
├── index.html       # トップページ
├── yumeuma-ai.html  # 夢馬AIの紹介・チャット埋め込みページ
├── yumeuma-ai.css   # 夢馬AIページ専用スタイル
├── style.min.css    # サイト共通スタイル（最小化済み）
├── script.js        # テーマ切り替え・UI制御
├── favicon.png      # サイトアイコン
├── ogp.svg          # SNS共有用画像
├── robots.txt       # クローラー向けの巡回ルール・サイトマップ案内
├── sitemap.xml      # 検索エンジン向けサイトマップ
└── README.md        # プロジェクトの説明
```

## SEO

検索エンジンにサイトの内容を正しく伝えるため、次の設定を行っています。

- ページタイトルとメタディスクリプション
- canonical URLによる正規URLの指定
- OGP・X Cardの共有情報
- JSON-LDによるWebSiteとPersonの構造化データ
- `robots.txt` によるサイトマップの案内
- `sitemap.xml` への公開ページの登録

現在の正規URLはVercelで公開しているドメインです。サイトマップにはトップページと夢馬AIのページを登録しています。Google Search Consoleでサイトの所有権確認とサイトマップの送信を行っています。

## Run Locally

このサイトは静的サイトなので、ビルドやパッケージのインストールは必要ありません。

1. リポジトリをクローンします。

   ```bash
   git clone https://github.com/rufus505/mysite.git
   cd mysite
   ```

2. ローカルサーバーを起動します。

   ```bash
   python -m http.server 8000
   ```

3. ブラウザで http://localhost:8000/ を開きます。

※ `index.html` を直接開いて確認することもできますが、一部のブラウザ機能や埋め込みコンテンツの確認にはローカルサーバーの利用をおすすめします。

## Deployment

### Production

本番サイトは **Vercel** で公開しています。

https://mysite-rho-azure.vercel.app/

GitHubリポジトリの `main` ブランチをVercelプロジェクトに接続しており、変更が反映されると自動でデプロイされます。

### AI Application

夢馬AIは **Gradio** を使って開発し、**Hugging Face Spaces** で公開しています。Webサイトの `yumeuma-ai.html` からアプリを埋め込み、サイト内で実際に会話できるようにしています。

### Source Code

ソースコードと変更履歴はGitHubで管理しています。

https://github.com/rufus505/mysite

## Future Improvements

このサイトは制作・学習とともに改善していく予定です。

- プロジェクトごとの詳細ページや制作記録の追加
- 学習・研究の進捗を分かりやすく表示
- 実際に動かせるデモや成果物へのリンクの追加
- 夢馬AIの埋め込み表示・利用体験の改善
- 情報設計、アクセシビリティ、SEO、表示速度の継続的な改善

## License

現時点では、このリポジトリに個別のライセンスを設定していません。コードやコンテンツの再利用を希望する場合は、事前に確認してください。
