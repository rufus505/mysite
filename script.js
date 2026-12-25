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
        '.about-copy>p': [
          '兵庫県の高校に通う学生です。数学や世界史が好きで、物事を一つの見方だけで決めつけず、背景や仕組みを考えることに関心があります。',
          '最近は<strong>AI・プログラミング・情報技術</strong>への興味が強くなり、HTML/CSS/JavaScriptでのWeb制作や、Google ColabとHugging Faceを使ったAIモデルの実験に取り組んでいます。',
          'また、国際情勢や安全保障、数学・科学の歴史、SFの世界観づくりにも関心があります。文房具、とくに筆記具を集めることも好きです。'
        ],
        '.profile-identity h3': ['江藤 夢馬', 'Yuma Eto'],
        '.profile-identity p': ['Yuma Eto', '江藤 夢馬'],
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
          'AI EXPERIMENT', 'WEB DEVELOPMENT', 'RESEARCH', 'GAME COLLECTION', 'WORLD BUILDING', 'RESEARCH NOTES', 'ENGINEERING INTEREST'
        ],
        '.card .status': [
          'EXPLORING', 'IN PROGRESS', 'IN PROGRESS', '2 TITLES', 'ONGOING IDEA', 'LEARNING', 'LEARNING THE BASICS'
        ],
        '.card h3': [
          '夢馬AI — Personal AI Experiment',
          'Personal Website',
          '人間っぽいAI、AIっぽい人間！？',
          'Games',
          'Xeros — Worldbuilding Universe',
          'Geopolitics Research Notes',
          '故障診断と原因の切り分け'
        ],
        '.card .button': [
          '夢馬AIを使う <span aria-hidden="true">↗</span>',
          'Personal Websiteの詳細を見る <span aria-hidden="true">↗</span>',
          '研究の詳細を見る <span aria-hidden="true">↗</span>',
          'ゲーム一覧を見る <span aria-hidden="true">↗</span>',
          '取り組みの詳細を見る <span aria-hidden="true">↗</span>'
        ],
        '.card p': [
          'Google ColabとHugging FaceでAIモデルを動かし、Hugging Face Spaces上の夢馬AIをWebサイトに埋め込んで公開しています。',
          'Vercelで公開している個人ポートフォリオ。HTML/CSS/JavaScriptを使い、情報設計からデザイン、実装、公開後の改善まで一貫して取り組んでいます。',
          'AIと人間の文章表現はどのように似ていくのか。文章の特徴や相互作用に注目し、問いを立てて調査・発表する探究活動です。',
          'ゲーム制作プロジェクトをまとめたページです。探索型RPGのECHOES OF THE ABYSSと、クリッカーゲームのCRYSTAL FACTORYを紹介しています。',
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
        '.journal-item .label': ['DEVELOPMENT LOG', 'ENGINEERING', 'AI EXPERIMENT', 'MATHEMATICS'],
        '.journal-item h3': [
          'AIを目指して、検索にたどり着くまで',
          '不具合の原因を考えることも、ものづくりの入口',
          'AIモデルを自分の環境で動かしてみる',
          '数学を、発見の歴史から理解したい'
        ],
        '.journal-item .button': ['記事を読む ↗'],
        '.journal-item p': [
          'WebLLM・RAGへの挑戦から、独自クライアントサイド検索とCommand Paletteへの統合までを振り返る開発記録。',
          '機器の問題をきっかけに、症状だけで判断せず、原因を仮定して切り分ける考え方に興味を持った。',
          'モデルを実際に動かすことで、AIを使う側から、仕組みを理解して作る側へ関心が広がった。',
          '公式を覚えるだけでなく、人類がどのような問題に出会い、考え方を発展させてきたのかを追って学びたい。'
        ],
        '.contact-feedback h3': ['ご意見・不具合の報告'],
        '.contact-feedback p': ['サイトに関するご意見や不具合の報告はこちらから。'],
        '.contact-feedback .button': ['Feedback ↗'],
        '.contact-github h3': ['制作物やコードはGitHubにまとめています。'],
        '.contact-github p': ['制作物やコードの詳細はGitHubでご覧いただけます。'],
        '.contact-github .button': ['GitHub Profile ↗'],
        '.footer-inner span': ['© 2026 Yuma Eto', '© 2026 Yuma Eto']
      };
  
      const englishTranslations = {
        '.skip-link': ['Skip to content'],
        '.hero .eyebrow': ['Student · Creator · Curious mind'],
        '.hero-lead': ['<strong>Turn curiosity into knowledge, and knowledge into creation.</strong><br>A portfolio documenting how I explore AI, programming, mathematics, and world affairs — learning how things work and turning ideas into something real.'],
        '.hero-actions .button.primary': ['Explore Projects <span aria-hidden="true">↘</span>'],
        '.hero-foot': ['PORTFOLIO / 2026 — KEEP EXPLORING'],
        '.about-copy>p': [
          'I am a high school student in Hyogo, Japan. I enjoy mathematics and world history, and I like exploring the backgrounds and systems behind things rather than looking at them from just one perspective.',
          'Recently, I have become especially interested in <strong>AI, programming, and information technology</strong>. I build websites with HTML, CSS, and JavaScript, and experiment with AI models using Google Colab and Hugging Face.',
          'I am also interested in international affairs, security, the history of mathematics and science, and science-fiction worldbuilding. I enjoy collecting stationery, especially writing instruments.'
        ],
        '.principle': ['Go beyond knowing: explore, experiment, create, and reflect.'],
        '#projects .section-intro': ['This portfolio features works in progress as well as completed projects. I update each entry as it develops.'],
        '.card .tag': ['AI EXPERIMENT', 'WEB DEVELOPMENT', 'RESEARCH', 'GAME COLLECTION', 'WORLDBUILDING', 'RESEARCH NOTES', 'ENGINEERING INTEREST'],
        '.card .status': ['EXPLORING', 'IN PROGRESS', 'IN PROGRESS', '2 TITLES', 'ONGOING IDEA', 'LEARNING', 'LEARNING THE BASICS'],
        '.card h3': [
          'Yuma AI — Personal AI Experiment',
          'Personal Website',
          'Human-like AI, AI-like Humans!?',
          'Games',
          'Xeros — Worldbuilding Universe',
          'Geopolitics Research Notes',
          'Troubleshooting and Root Cause Analysis'
        ],
        '.card .button': [
          'Use Yumeuma AI <span aria-hidden="true">↗</span>',
          'View Personal Website details <span aria-hidden="true">↗</span>',
          'View research <span aria-hidden="true">↗</span>',
          'Explore games <span aria-hidden="true">↗</span>',
          'View project details <span aria-hidden="true">↗</span>'
        ],
        '.card p': [
          'An AI project using Google Colab and Hugging Face. The Yumeuma AI demo is embedded in this portfolio through Hugging Face Spaces.',
          'A portfolio hosted on Vercel. I independently work on its information architecture, design, implementation, and ongoing improvements using HTML, CSS, and JavaScript.',
          'An inquiry-based project exploring how AI and human writing styles resemble one another through textual features and their interaction.',
          'A collection of game projects, featuring the exploration RPG ECHOES OF THE ABYSS and the clicker game CRYSTAL FACTORY.',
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
        '.journal-item .label': ['DEVELOPMENT LOG', 'ENGINEERING', 'AI EXPERIMENT', 'MATHEMATICS'],
        '.journal-item h3': [
          'From AI to Search',
          'Understanding failures can be the starting point of engineering',
          'Running an AI model in my own environment',
          'Understanding mathematics through the history of discovery'
        ],
        '.journal-item .button': ['Read the article ↗'],
        '.journal-item p': [
          'A development log tracing the attempt to build a portfolio AI with WebLLM and RAG, the shift to custom client-side search, and its integration into the Command Palette.',
          'A device issue sparked my interest in diagnosing problems by forming hypotheses and isolating possible causes instead of judging by symptoms alone.',
          'Running a model myself expanded my interest from using AI to understanding how it works and learning how to build with it.',
          'Rather than only memorizing formulas, I want to explore the problems people encountered and how mathematical ideas developed over time.'
        ],
        '.contact-feedback h3': ['Feedback & issue reports'],
        '.contact-feedback p': ['Share your thoughts about the site or report a problem here.'],
        '.contact-feedback .button': ['Feedback ↗'],
        '.contact-github h3': ['My projects and code are collected on GitHub.'],
        '.contact-github p': ['Explore my projects and source code on GitHub.'],
        '.contact-github .button': ['GitHub Profile ↗']
      };
  
      function applyTranslations(language) {
        const english = language === 'en';
        Object.entries(translations).forEach(([selector, japaneseValues]) => {
          if (document.body.dataset.translationScope === 'games' && selector.startsWith('.card')) return;
          const values = english ? (englishTranslations[selector] || japaneseValues) : japaneseValues;
          document.querySelectorAll(selector).forEach((node, index) => {
            if (node.closest('[data-no-translate]')) return;
            const value = values[index];
            if (value === undefined) return;
            if (selector === '.hero-lead' || selector === '.hero-actions .button.primary' || selector === '.about-copy>p' || selector === '.card .button') {
              node.innerHTML = value;
            } else {
              node.textContent = value;
            }
          });
        });
        // The home Explore section is intentionally excluded from the generic translation
        // pass because its cards share selectors with project cards. Translate it explicitly.
        const exploreSection = document.querySelector('#explore');
        if (exploreSection) {
          const exploreCopy = language === 'en'
            ? {
                intro: 'Explore areas of interest and activities in more detail on their dedicated pages.',
                descriptions: [
                  'An overview of my interests and approach to learning and creating.',
                  'A record of projects involving AI experiments, web development, and independent research.',
                  'Questions about AI and society, world affairs, mathematics, and science.',
                  'Learning topics and the process of turning questions into understanding.',
                  'Insights and reflections from projects and learning.',
                  'Create QR codes from URLs or text and customize their appearance.'
                ],
                buttons: ['View profile ↗', 'View projects ↗', 'Explore research ↗', 'View learning notes ↗', 'Read journal ↗', 'Open QR Code Generator ↗']
              }
            : {
                intro: '関心のある分野や活動を、それぞれのページで詳しく紹介しています。',
                descriptions: [
                  '関心分野や、学び・制作に向き合う姿勢。',
                  'AI実験、Web制作、探究活動などの制作記録。',
                  'AIと社会、国際情勢、数学・科学などの問い。',
                  '学習テーマと、問いから理解へ進むプロセス。',
                  '制作や学習の中で生まれた気づきと考察。',
                  'URLやテキストからQRコードを生成し、デザインをカスタマイズ。'
                ],
                buttons: ['プロフィールを見る ↗', '制作を見る ↗', '研究テーマを見る ↗', '学習記録を見る ↗', 'ジャーナルを読む ↗', 'ツールを使う ↗']
              };
          const intro = exploreSection.querySelector('.section-intro');
          if (intro) intro.textContent = exploreCopy.intro;
          exploreSection.querySelectorAll('.card').forEach((card, index) => {
            const description = card.querySelector('p');
            const button = card.querySelector('.button');
            if (description && exploreCopy.descriptions[index]) {
              description.textContent = exploreCopy.descriptions[index];
            }
            if (button && exploreCopy.buttons[index]) {
              button.textContent = exploreCopy.buttons[index];
            }
          });
        }

        const recommendedCard = document.querySelector('.recommended-card');
        if (recommendedCard) {
          const copy = language === 'en'
            ? { badge: 'RECOMMENDED', title: 'New here? Start with About.', description: 'Get to know my interests and how I approach learning, research, and creating.', link: 'Read my profile' }
            : { badge: 'おすすめ', title: '初めての方へ', description: 'まずはAboutで、夢馬の興味や学び・制作への取り組みを紹介します。', link: 'プロフィールを見る' };
          recommendedCard.querySelector('[data-recommended-badge]').textContent = copy.badge;
          recommendedCard.querySelector('[data-recommended-title]').textContent = copy.title;
          recommendedCard.querySelector('[data-recommended-description]').textContent = copy.description;
          recommendedCard.querySelector('[data-recommended-link]').textContent = copy.link;
        }

        // Content that is intentionally identical in both languages remains unchanged.
        document.querySelectorAll('.fact span').forEach((node, index) => {
          node.textContent = ['TECHNOLOGY', 'LOGIC & PROOFS', 'PAST & SOCIETY', 'IMAGINATION'][index];
        });
        document.querySelectorAll('.topic-list span').forEach((node, index) => {
          const japanese = ['HTML / CSS', 'JavaScript', 'Python', '生成AI・LLM', '数学史・証明', '世界史', '国際情勢', '韓国語'];
          const english = ['HTML / CSS', 'JavaScript', 'Python', 'Generative AI / LLMs', 'History of Mathematics / Proofs', 'World History', 'International Affairs', 'Korean'];
          node.textContent = (language === 'en' ? english : japanese)[index];
        });
        // Project cards have a fixed, documented order. Games collection pages use their own
        // Japanese/English documents and must not inherit this Projects-only metadata mapping.
        if (document.body.dataset.translationScope !== 'games') {
          const projectMeta = [
            ['Python', 'Hugging Face', 'LLM'],
            ['HTML', 'CSS', 'JavaScript', 'Vercel', 'Hugging Face', 'etc.'],
            ['Generative AI', 'Writing', 'Research'],
            ['Game Development', 'Phaser 3', 'Interactive'],
            ['Sci-Fi', 'Writing', 'Worldbuilding'],
            ['Geopolitics', 'History', 'Security'],
            ['Troubleshooting', 'Systems', 'Engineering']
          ];
          document.querySelectorAll('#projects .card .card-meta').forEach((meta, index) => {
            meta.querySelectorAll('span').forEach((span, i) => {
              const technologies = projectMeta[index] || [];
              if (technologies[i]) span.textContent = technologies[i];
            });
          });
        }
      }
      function setLanguage(language) {
        const english = language === 'en';
        const targetPage = document.body.dataset[english ? 'languageEnPage' : 'languageJaPage'];
        if (targetPage && location.pathname !== new URL(targetPage, location.href).pathname) {
          try { localStorage.setItem('language', language); } catch (_) {}
          location.replace(targetPage);
          return;
        }
        root.lang = english ? 'en' : 'ja';
        root.dataset.language = language;
        try { localStorage.setItem('language', language); } catch (_) {}
        document.querySelectorAll('[data-language-choice]').forEach(button => {
          const active = button.dataset.languageChoice === language;
          button.classList.toggle('active', active);
          button.setAttribute('aria-pressed', String(active));
        });
        const labels = english ? ['Home','About','Projects','Research','Learning','Journal','Yuma AI'] : ['ホーム','プロフィール','制作','研究・関心','学習','ジャーナル','夢馬AI'];
        navLinks.querySelectorAll('a').forEach((link,index) => { link.textContent = labels[index] || link.textContent; });
        applyTranslations(language);
        window.dispatchEvent(new CustomEvent('site-language-change', { detail: { language } }));
        document.querySelectorAll('[data-language-ja-href][data-language-en-href]').forEach(link => {
          link.href = english ? link.dataset.languageEnHref : link.dataset.languageJaHref;
        });
        const researchProjectLink = document.querySelector('[data-language-aware-project-link]');
        if (researchProjectLink) {
          researchProjectLink.href = english
            ? './projects/human-like-ai-en.html'
            : './projects/human-like-ai.html';
        }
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
        const contactGithub = document.querySelector('.contact-github .button');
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

// Load the global Command Palette on every page, including nested project pages.
(() => {
  const sharedScript = document.currentScript;
  if (!sharedScript) return;
  const paletteScript = document.createElement('script');
  paletteScript.src = new URL('command-palette.js', sharedScript.src).href;
  paletteScript.defer = true;
  document.head.append(paletteScript);
  const paletteStyle = document.createElement('link');
  paletteStyle.rel = 'stylesheet';
  paletteStyle.href = new URL('command-palette.css', sharedScript.src).href;
  document.head.append(paletteStyle);
})();


// Load Reading Experience features on Projects, Research, Journal, and project detail pages.
(() => {
  const sharedScript = document.currentScript;
  const page = document.body?.dataset.page || '';
  if (!sharedScript || !['projects', 'research', 'journal'].includes(page)) return;

  [
    { file: 'reading-settings.js', type: 'script' },
    { file: 'reading-progress.js', type: 'script' },
    { file: 'reading-settings.css', type: 'style' },
    { file: 'reading-progress.css', type: 'style' }
  ].forEach(asset => {
    if (asset.type === 'script') {
      const element = document.createElement('script');
      element.src = new URL(asset.file, sharedScript.src).href;
      element.defer = true;
      document.head.append(element);
    } else {
      const element = document.createElement('link');
      element.rel = 'stylesheet';
      element.href = new URL(asset.file, sharedScript.src).href;
      document.head.append(element);
    }
  });
})();
