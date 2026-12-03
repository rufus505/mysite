// Register the service worker to speed up repeat visits with browser-side caching.
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // The site remains usable even if service-worker registration fails.
    });
  }, { once: true });
}

document.documentElement.classList.add('js');
    try {
      const saved = localStorage.getItem('theme');
      const preferred = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      document.documentElement.dataset.theme = saved || preferred;
    } catch (_) { document.documentElement.dataset.theme = 'dark'; }

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
      const menuButton = document.getElementById('menuToggle');
      const navLinks = document.getElementById('navLinks');
      const topbar = document.getElementById('topbar');
      const settingsToggle = document.getElementById('settingsToggle');
      const settingsPanel = document.getElementById('settingsPanel');
      const settingsBackdrop = document.getElementById('settingsBackdrop');
      const settingsClose = document.getElementById('settingsClose');
      const currentPage = document.body.dataset.page || 'home';
      navLinks.querySelectorAll('[data-nav]').forEach(link => {
        if (link.dataset.nav === currentPage) link.setAttribute('aria-current', 'page');
      });
  
      function setTheme(theme) {
        root.dataset.theme = theme;
        try { localStorage.setItem('theme', theme); } catch (_) {}
        document.querySelectorAll('[data-theme-choice]').forEach(button => {
          const active = button.dataset.themeChoice === theme;
          button.classList.toggle('active', active);
          button.setAttribute('aria-pressed', String(active));
        });
      }
      const translations = {
        '.skip-link': ['本文へスキップ', 'Skip to content'],
        '.hero .eyebrow': ['Student · Creator · Curious mind'],
        '.hero-lead': [
          '<strong>興味を知識に、知識を制作へ。</strong><br>AI・プログラミング・数学・国際情勢。気になったことを調べ、仕組みを理解し、自分の手で形にする過程を記録するポートフォリオです。',
          '<strong>Turn curiosity into knowledge, and knowledge into creation.</strong><br>A portfolio documenting how I explore AI, programming, mathematics, and world affairs — learning how things work and turning ideas into something real.'
        ],
        '.hero-actions .button.primary': [
          '制作・研究を見る <span aria-hidden="true">↘</span>',
          'Explore Projects <span aria-hidden="true">↘</span>'
        ],
        '.hero-foot': ['PORTFOLIO / 2026 — KEEP EXPLORING'],
        '.about-copy p': [
          '兵庫県の高校に通う学生です。数学や世界史が好きで、物事を一つの見方だけで決めつけず、背景や仕組みを考えることに関心があります。',
          '最近は<strong>AI・プログラミング・情報技術</strong>への興味が強くなり、HTML/CSS/JavaScriptでのWeb制作や、Google ColabとHugging Faceを使ったAIモデルの実験に取り組んでいます。',
          'また、国際情勢や安全保障、数学・科学の歴史、SFの世界観づくりにも関心があります。文房具、とくに筆記具を集めることも好きです。'
        ],
        '.principle': [
          '知るだけで終わらせず、調べる・試す・作る・振り返る。',
          'Go beyond knowing: explore, experiment, create, and reflect.'
        ],
        '.fact span': [
          'TECHNOLOGY', 'LOGIC & PROOFS', 'PAST & SOCIETY', 'IMAGINATION'
        ],
        '#projects .section-intro': [
          '完成したものだけでなく、試行錯誤の途中にある制作・研究も掲載しています。進捗は変化に合わせて更新していきます。',
          'This portfolio features works in progress as well as completed projects. I update each entry as it develops.'
        ],
        '.card .tag': [
          'AI EXPERIMENT', 'WEB DEVELOPMENT', 'RESEARCH', 'WORLD BUILDING', 'RESEARCH NOTES', 'ENGINEERING INTEREST'
        ],
        '.card .status': [
          'EXPLORING', 'IN PROGRESS', 'IN PROGRESS', 'ONGOING IDEA', 'LEARNING', 'LEARNING THE BASICS'
        ],
        '.card h3': [
          'Yuma AI — Personal AI Experiment',
          'Personal Website',
          '人間っぽいAI、AIっぽい人間！？',
          'Xeros — Worldbuilding Universe',
          'Geopolitics Research Notes',
          '故障診断と原因の切り分け'
        ],
        '.card .button': [
          '夢馬AIを使う <span aria-hidden="true">↗</span>',
          '研究の詳細を見る <span aria-hidden="true">↗</span>',
          '取り組みの詳細を見る <span aria-hidden="true">↗</span>'
        ],
        '.card p': [
          'Google ColabとHugging FaceでAIモデルを動かし、Hugging Face Spaces上の夢馬AIをWebサイトに埋め込んで公開しています。',
          'GitHub Pagesで公開しているポートフォリオ。HTML/CSS/JavaScriptを使い、情報設計からデザイン、実装、改善まで自分で進めています。',
          'AIと人間の文章表現はどのように似ていくのか。文章の特徴や相互作用に注目し、問いを立てて調査・発表する探究活動です。',
          '超生命体Xerosと惑星Glaevaを中心に、独自の設定や歴史を組み立てるSF世界観プロジェクト。',
          '台湾海峡、朝鮮半島、日本の安全保障など、国際情勢に関する情報を集め、複数の視点から整理する個人学習。',
          '身近なデジタル機器の不具合をきっかけに、ソフトウェアとハードウェアの違い、仮説の立て方、検証の進め方に関心を持ちました。'
        ],
        '#research .section-intro': [
          '答えを覚えるだけでなく、「なぜそうなるのか」「別の見方はできないか」を考えるためのテーマです。',
          'These are topics that encourage me to ask not only what the answer is, but why it is so and whether there are other ways to look at it.'
        ],
        '.research-main .tag': ['CURRENT RESEARCH'],
        '.research-main h3': [
          'AIと人間の文章表現は、互いにどのような影響を与えるのか？',
          'How do AI and human writing styles influence one another?'
        ],
        '.research-main p': [
          '生成AIの文章を人間はどう受け取り、人間の書き方はAIの普及によってどう変わるのか。文章の特徴を比較しながら、AIと人間の関係を考えています。調査・分析の進展に合わせて内容を更新します。',
          'How do people perceive AI-generated writing, and how is human writing changing as AI becomes widespread? By comparing features of written texts, I explore the relationship between AI and people. This section will evolve as the research progresses.'
        ],
        '.research-side h3': ['AIと社会', '国際情勢・安全保障', '数学・科学・宇宙'],
        '.research-side p': [
          '生成AIの進歩、AIエージェント、教育や情報格差、社会への影響。',
          '国際関係、紛争、地政学、日本を取り巻く安全保障環境。',
          '数学が発展してきた歴史、証明、科学技術の新しい動向。'
        ],
        '#learning .section-intro': [
          '学習した内容を、実際の制作や説明に結びつけることを大切にしています。',
          'I value connecting what I learn to practical projects and clear explanations.'
        ],
        '.learning-step b': ['問いを立てる', '調べて理解する', '試して作る', '記録して改善'],
        '.learning-step span': [
          '何が分からないのかを明確にする',
          '資料・歴史・仕組みを確認する',
          '演習・実験・プログラムで確かめる',
          '結果と課題を次の学びにつなげる'
        ],
        '.topic-list span': [
          'HTML / CSS', 'JavaScript', 'Python', '生成AI・LLM',
          '数学史・証明', '世界史', '国際情勢', '韓国語'
        ],
        '#journal .section-intro': [
          '学びの途中で気づいたことや、今後深めたい問いを残す場所です。ここでは、これまでの会話や取り組みから確認できる関心を出発点として整理しています。',
          'A space for recording discoveries along the way and questions I want to explore further. These entries reflect interests that have emerged through my learning and projects.'
        ],
        '.journal-item .label': ['ENGINEERING', 'AI EXPERIMENT', 'MATHEMATICS'],
        '.journal-item h3': [
          '不具合の原因を考えることも、ものづくりの入口',
          'AIモデルを自分の環境で動かしてみる',
          '数学を、発見の歴史から理解したい'
        ],
        '.journal-item p': [
          '機器の問題をきっかけに、症状だけで判断せず、原因を仮定して切り分ける考え方に興味を持った。',
          'モデルを実際に動かすことで、AIを使う側から、仕組みを理解して作る側へ関心が広がった。',
          '公式を覚えるだけでなく、人類がどのような問題に出会い、考え方を発展させてきたのかを追って学びたい。'
        ],
        '.contact-panel h3': ["Let's keep exploring."],
        '.contact-panel p': ['制作物やコードはGitHubにまとめています。', 'My projects and code are collected on GitHub.'],
        '.footer-inner span': ['© 2026 Yuma Eto', '© 2026 Yuma Eto'],

        '.updates-page-intro .eyebrow': ['SITE HISTORY / SELECTED MILESTONES'],
        '.updates-page-intro h1': ['Updates'],
        '.updates-page-intro p': ['mysiteの歩みから、訪問者に伝えたい大きな変化を記録しています。'],
        '.update-title span': ['Portfolio Searchを公開','サイト構造を独立ページへ再設計','公開環境をVercelへ移行','夢馬AIをポートフォリオに統合','SEOと表示速度の基盤を改善','日英対応と共通インターフェースを刷新','ポートフォリオの内容を再構成'],
        '.update-description': [
          'Projects・Research・Learning・Journalなど、サイト内の情報を日本語で横断検索できるPortfolio Searchを公開。回答を生成するAIではなく、関連するページや情報を見つける検索機能として設計しました。',
          'About・Projects・Research・Learning・Journalを独立したページに分割。制作物ごとの詳細ページも追加し、情報を探しやすく、内容を深く読める構成へ変更しました。',
          '公開環境をVercelに一本化。GitHubをソースコード管理に使いながら、サイトの公開とPreview確認を行える構成に移行しました。',
          'Hugging Face Spaces上のチャットアプリを、ポートフォリオ内の独立した夢馬AIページに統合。サイトから実際にAIと会話できるようになりました。',
          'サイトマップやrobots.txt、canonical、構造化データを整備。フォント読み込みの見直し、CSSの最適化、Service Workerによる静的ファイルのキャッシュも導入しました。',
          '日本語・英語の切り替え、ライト・ダークテーマ、設定パネルを整備。共通CSS・JavaScriptの分離や、アクセシビリティとSNS共有用メタデータも改善しました。',
          'プロフィールや制作、研究、学習、ジャーナルの内容を整理。ポートフォリオを、学びと制作の過程を伝える構成へ更新しました。'
        ],
        '.update-link': ['関連ページを見る','関連ページを見る','サイトを見る','夢馬AIを見る','サイトを見る','サイトの設定を見る','制作を見る'],
        '.updates-note p': ['ここに掲載しているのは、サイトを訪れる人にとって意味のある節目だけです。日々の修正やコード単位の変更は掲載していません。'],
        '.updates-source-link': ['コードレベルの変更履歴はGitHubで確認できます ↗']
      };
  
      const englishTranslations = {
        '.skip-link': ['Skip to content'],
        '.hero .eyebrow': ['Student · Creator · Curious mind'],
        '.hero-lead': ['<strong>Turn curiosity into knowledge, and knowledge into creation.</strong><br>A portfolio documenting how I explore AI, programming, mathematics, and world affairs — learning how things work and turning ideas into something real.'],
        '.hero-actions .button.primary': ['Explore Projects <span aria-hidden="true">↘</span>'],
        '.hero-foot': ['PORTFOLIO / 2026 — KEEP EXPLORING'],
        '.about-copy p': [
          'I am a high school student in Hyogo, Japan. I enjoy mathematics and world history, and I like exploring the backgrounds and systems behind things rather than looking at them from just one perspective.',
          'Recently, I have become especially interested in <strong>AI, programming, and information technology</strong>. I build websites with HTML, CSS, and JavaScript, and experiment with AI models using Google Colab and Hugging Face.',
          'I am also interested in international affairs, security, the history of mathematics and science, and science-fiction worldbuilding. I enjoy collecting stationery, especially writing instruments.'
        ],
        '.principle': ['Go beyond knowing: explore, experiment, create, and reflect.'],
        '#projects .section-intro': ['This portfolio features works in progress as well as completed projects. I update each entry as it develops.'],
        '.card .tag': ['AI EXPERIMENT', 'WEB DEVELOPMENT', 'RESEARCH', 'WORLDBUILDING', 'RESEARCH NOTES', 'ENGINEERING INTEREST'],
        '.card .status': ['EXPLORING', 'IN PROGRESS', 'IN PROGRESS', 'ONGOING IDEA', 'LEARNING', 'LEARNING THE BASICS'],
        '.card h3': [
          'Yuma AI — Personal AI Experiment',
          'Personal Website',
          'Human-like AI, AI-like Humans!?',
          'Xeros — Worldbuilding Universe',
          'Geopolitics Research Notes',
          'Troubleshooting and Root Cause Analysis'
        ],
        '.card .button': [
          'Use Yumeuma AI <span aria-hidden="true">↗</span>',
          'View research <span aria-hidden="true">↗</span>',
          'View project <span aria-hidden="true">↗</span>'
        ],
        '.card p': [
          'An AI project using Google Colab and Hugging Face. The Yuma AI demo is now embedded in this portfolio through Hugging Face Spaces.',
          'A portfolio published with GitHub Pages. I work on its information architecture, design, implementation, and improvements using HTML, CSS, and JavaScript.',
          'How are AI-generated and human-written texts becoming similar? This research project explores writing characteristics and interaction through investigation and presentation.',
          'A science-fiction universe built around the super-organism Xeros and the planet Glaeva, with original settings and history.',
          'Independent study of international affairs, including the Taiwan Strait, the Korean Peninsula, and Japan’s security environment, organized from multiple perspectives.',
          'A malfunction in a familiar digital device sparked my interest in the differences between software and hardware, forming hypotheses, and testing possible causes.'
        ],
        '#research .section-intro': ['Topics that encourage me to ask not only what the answer is, but why it is so and whether there are other ways to look at it.'],
        '.research-main .tag': ['CURRENT RESEARCH'],
        '.research-main h3': ['How do AI and human writing styles influence one another?'],
        '.research-main p': ['How do people perceive AI-generated writing, and how is human writing changing as AI becomes widespread? By comparing features of written texts, I explore the relationship between AI and people. This section will evolve as the research progresses.'],
        '.research-side h3': ['AI and Society', 'International Affairs and Security', 'Mathematics, Science, and Space'],
        '.research-side p': [
          'Advances in generative AI, AI agents, education, information inequality, and their effects on society.',
          'International relations, conflicts, geopolitics, and the security environment surrounding Japan.',
          'The history of mathematics, mathematical proofs, and emerging developments in science and technology.'
        ],
        '#learning .section-intro': ['I value connecting what I learn to practical projects and clear explanations.'],
        '.learning-step b': ['Ask a Question', 'Research and Understand', 'Experiment and Build', 'Reflect and Improve'],
        '.learning-step span': [
          'Clarify what I want to understand',
          'Explore sources, history, and underlying systems',
          'Test ideas through exercises, experiments, and code',
          'Use results and challenges to guide the next step'
        ],
        '#journal .section-intro': ['A space for recording discoveries along the way and questions I want to explore further. These entries reflect interests that have emerged through my learning and projects.'],
        '.journal-item .label': ['ENGINEERING', 'AI EXPERIMENT', 'MATHEMATICS'],
        '.journal-item h3': [
          'Understanding failures can be the starting point of engineering',
          'Running an AI model in my own environment',
          'Understanding mathematics through the history of discovery'
        ],
        '.journal-item p': [
          'A device issue sparked my interest in diagnosing problems by forming hypotheses and isolating possible causes instead of judging by symptoms alone.',
          'Running a model myself expanded my interest from using AI to understanding how it works and learning how to build with it.',
          'Rather than only memorizing formulas, I want to explore the problems people encountered and how mathematical ideas developed over time.'
        ],
        '.contact-panel h3': ['Let’s keep exploring.'],
        '.contact-panel p': ['My projects and code are collected on GitHub.'],

        '.updates-page-intro .eyebrow': ['SITE HISTORY / SELECTED MILESTONES'],
        '.updates-page-intro h1': ['Updates'],
        '.updates-page-intro p': ['A curated record of the major changes that shape this portfolio.'],
        '.update-title span': ['Portfolio Search launched','Portfolio reorganized into dedicated pages','Production hosting moved to Vercel','Yumeuma AI integrated into the portfolio','SEO and performance foundations improved','Bilingual experience and shared interface refreshed','Portfolio content and structure reorganized'],
        '.update-description': [
          'Launched Portfolio Search, a Japanese-language search experience spanning Projects, Research, Learning, Journal, and other site content. It is designed to find relevant pages and information rather than generate AI answers.',
          'Separated About, Projects, Research, Learning, and Journal into dedicated pages. Added individual project detail pages to make information easier to navigate and explore in depth.',
          'Consolidated production hosting on Vercel. GitHub remains the source-code home, while Vercel provides production deployment and Preview environments.',
          'Integrated the chat application hosted on Hugging Face Spaces into a dedicated Yumeuma AI page, allowing visitors to interact with the model from the portfolio.',
          'Improved the sitemap, robots.txt, canonical URLs, and structured data. Also refined font loading, optimized CSS, and introduced Service Worker caching for static assets.',
          'Added Japanese and English language switching, light and dark themes, and a settings panel. Also separated shared CSS and JavaScript and improved accessibility and social-sharing metadata.',
          'Reorganized the profile, projects, research, learning, and journal content to better communicate the process of learning, exploration, and creation.'
        ],
        '.update-link': ['Open related page','Open related page','Visit website','Explore Yumeuma AI','Visit website','Explore site settings','Explore projects'],
        '.updates-note p': ['This page highlights only milestones that matter to visitors. Routine fixes and code-level changes are intentionally left out.'],
        '.updates-source-link': ['View the code-level development history on GitHub ↗']
      };
  
      function applyTranslations(language) {
        const english = language === 'en';
        Object.entries(translations).forEach(([selector, japaneseValues]) => {
          const values = english ? (englishTranslations[selector] || japaneseValues) : japaneseValues;
          document.querySelectorAll(selector).forEach((node, index) => {
            if (node.closest('[data-no-translate]')) return;
            const value = values[index];
            if (value === undefined) return;
            if (selector === '.hero-lead' || selector === '.hero-actions .button.primary' || selector === '.about-copy p' || selector === '.card .button') {
              node.innerHTML = value;
            } else {
              node.textContent = value;
            }
          });
        });
        // Content that is intentionally identical in both languages remains unchanged.
        document.querySelectorAll('.fact span').forEach((node, index) => {
          node.textContent = ['TECHNOLOGY', 'LOGIC & PROOFS', 'PAST & SOCIETY', 'IMAGINATION'][index];
        });
        document.querySelectorAll('.topic-list span').forEach((node, index) => {
          const japanese = ['HTML / CSS', 'JavaScript', 'Python', '生成AI・LLM', '数学史・証明', '世界史', '国際情勢', '韓国語'];
          const english = ['HTML / CSS', 'JavaScript', 'Python', 'Generative AI / LLMs', 'History of Mathematics / Proofs', 'World History', 'International Affairs', 'Korean'];
          node.textContent = (language === 'en' ? english : japanese)[index];
        });
        document.querySelectorAll('.card .card-meta').forEach((meta, index) => {
          const english = [
            ['Python', 'Hugging Face', 'LLM'],
            ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
            ['Generative AI', 'Writing', 'Research'],
            ['Sci-Fi', 'Writing', 'Worldbuilding'],
            ['Geopolitics', 'History', 'Security'],
            ['Troubleshooting', 'Systems', 'Engineering']
          ];
          const japanese = [
            ['Python', 'Hugging Face', 'LLM'],
            ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
            ['Generative AI', 'Writing', 'Research'],
            ['Sci-Fi', 'Writing', 'Worldbuilding'],
            ['Geopolitics', 'History', 'Security'],
            ['Troubleshooting', 'Systems', 'Engineering']
          ];
          meta.querySelectorAll('span').forEach((span, i) => {
            span.textContent = (language === 'en' ? english : japanese)[index][i] || span.textContent;
          });
        });
      }
      function setLanguage(language) {
        const english = language === 'en';
        root.lang = english ? 'en' : 'ja';
        root.dataset.language = language;
        try { localStorage.setItem('language', language); } catch (_) {}
        document.querySelectorAll('[data-language-choice]').forEach(button => {
          const active = button.dataset.languageChoice === language;
          button.classList.toggle('active', active);
          button.setAttribute('aria-pressed', String(active));
        });
        const labels = english ? ['Home','About','Projects','Research','Learning','Journal','Yuma AI','Portfolio Search','Updates'] : ['ホーム','プロフィール','制作','研究・関心','学習','ジャーナル','夢馬AI','Portfolio Search','更新履歴'];
        navLinks.querySelectorAll('a').forEach((link,index) => { link.textContent = labels[index] || link.textContent; });
        applyTranslations(language);
        document.querySelector('.skip-link').textContent = english ? 'Skip to content' : '本文へスキップ';
        document.querySelector('nav').setAttribute('aria-label', english ? 'Main navigation' : 'メインナビゲーション');
        document.querySelector('.brand').setAttribute('aria-label', english ? 'Home' : 'ホーム');
        document.querySelector('.topic-list')?.setAttribute('aria-label', english ? 'Learning topics' : '学習テーマ');
        settingsToggle.setAttribute('aria-label', english ? 'Open settings' : '設定を開く');
        settingsClose.setAttribute('aria-label', english ? 'Close settings' : '設定を閉じる');
        menuButton.setAttribute('aria-label', english ? 'Open menu' : 'メニューを開く');
        document.querySelector('.settings-kicker').textContent = 'PREFERENCES';
        document.getElementById('settingsTitle').textContent = 'Settings';
        document.getElementById('themeLabel').textContent = 'Theme';
        document.getElementById('languageLabel').textContent = 'Language';
        document.querySelectorAll('.setting-options')[0].setAttribute('aria-label', 'Theme');
        document.querySelectorAll('.setting-options')[1].setAttribute('aria-label', 'Language');
        document.querySelector('.settings-footer').innerHTML = 'YUMA ETO <span>·</span> SETTINGS';
        const heroGithub = document.querySelector('.hero-actions .button.secondary');
        if (heroGithub) heroGithub.innerHTML = 'GitHub <span aria-hidden="true">↗</span>';
        const contactGithub = document.querySelector('.contact-panel .button');
        if (contactGithub) contactGithub.textContent = 'GitHub Profile ↗';
        document.title = document.body.dataset[english ? 'titleEn' : 'titleJa'] || document.title;
      }
      // Keep keyboard focus inside the settings dialog and make the page behind it inert.
      let backgroundInertStates = new Map();
      const focusableSelector = [
        'a[href]', 'area[href]', 'button:not([disabled])',
        'input:not([disabled])', 'select:not([disabled])',
        'textarea:not([disabled])', '[contenteditable="true"]',
        '[tabindex]:not([tabindex="-1"])'
      ].join(',');

      function setBackgroundInert(inert) {
        [...document.body.children].forEach(element => {
          if (element === settingsPanel || element === settingsBackdrop) return;
          if (inert) {
            if (!backgroundInertStates.has(element)) {
              backgroundInertStates.set(element, element.inert);
            }
            element.inert = true;
          } else if (backgroundInertStates.has(element)) {
            element.inert = backgroundInertStates.get(element);
            backgroundInertStates.delete(element);
          }
        });
      }

      function getDialogFocusableElements() {
        return [...settingsPanel.querySelectorAll(focusableSelector)].filter(element =>
          !element.hidden &&
          element.getAttribute('aria-hidden') !== 'true' &&
          element.getClientRects().length > 0
        );
      }

      function openSettings() {
        settingsBackdrop.hidden = false;
        setBackgroundInert(true);
        settingsPanel.setAttribute('aria-hidden', 'false');
        settingsToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('settings-open');
        requestAnimationFrame(() => {
          settingsPanel.classList.add('open');
          settingsClose.focus();
        });
      }

      function closeSettings() {
        settingsPanel.classList.remove('open');
        settingsPanel.setAttribute('aria-hidden', 'true');
        settingsToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('settings-open');
        setBackgroundInert(false);
        window.setTimeout(() => { settingsBackdrop.hidden = true; }, 380);
        settingsToggle.focus();
      }
      settingsToggle.addEventListener('click', openSettings);
      settingsClose.addEventListener('click', closeSettings);
      settingsBackdrop.addEventListener('click', closeSettings);
      document.addEventListener('keydown', event => {
        if (!settingsPanel.classList.contains('open')) return;

        if (event.key === 'Escape') {
          event.preventDefault();
          closeSettings();
          return;
        }

        if (event.key !== 'Tab') return;

        const focusable = getDialogFocusableElements();
        if (focusable.length === 0) {
          event.preventDefault();
          settingsPanel.focus();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!settingsPanel.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && (active === first || active === settingsPanel)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      });
      document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => setTheme(button.dataset.themeChoice)));
      document.querySelectorAll('[data-language-choice]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.languageChoice)));
      let savedTheme = 'dark', savedLanguage = 'ja';
      try { savedTheme = localStorage.getItem('theme') || root.dataset.theme || 'dark'; savedLanguage = localStorage.getItem('language') || 'ja'; } catch (_) {}
      setTheme(savedTheme);
      setLanguage(savedLanguage);
  
      menuButton.addEventListener('click', () => {
        const open = menuButton.getAttribute('aria-expanded') !== 'true';
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.setAttribute('aria-label', root.lang === 'en' ? (open ? 'Close menu' : 'Open menu') : (open ? 'メニューを閉じる' : 'メニューを開く'));
        menuButton.textContent = open ? '×' : '☰';
        navLinks.classList.toggle('open', open);
      });
      navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', root.lang === 'en' ? 'Open menu' : 'メニューを開く');
        menuButton.textContent = '☰';
      }));
  
      function onScroll() { topbar.classList.toggle('scrolled', window.scrollY > 24); }
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
  
      if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
      } else {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
      }
});
