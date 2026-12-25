(() => {
  const root = document.documentElement;
  const $ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const setText = (node, value) => { if (node && value !== undefined) node.textContent = value; };
  function apply(language) {
    const en = language === 'en';
    const pick = pair => pair[en ? 0 : 1];
    const hero = $('.article-hero h1')[0];
    if (hero) hero.innerHTML = en ? 'From AI to<br>Search<span>.</span>' : 'AIを目指して、<br>検索にたどり着くまで<span>.</span>';
    setText($('.article-deck')[0], pick(["A development log of building a portfolio AI with WebLLM and RAG, then pivoting to a custom client-side search system.","WebLLM・RAGへの挑戦から、独自のクライアントサイド検索へと方針を変えた開発記録。"]));
    setText($('.article-toc b')[0], pick(["CONTENTS","目次"]));
    $('[data-caption="yumeuma"]').forEach(node => setText(node, pick(["The Yumeuma AI for Portfolios prototype: an attempt to let visitors ask questions about the portfolio using WebLLM in the browser.","夢馬AI for Portfoliosの実行画面。WebLLMを使い、ブラウザ内でポートフォリオについて質問できるAIを目指した。"])));
    $('[data-caption="search"]').forEach(node => setText(node, pick(["Portfolio Search: after changing direction, the project became a client-side search tool for exploring information across the portfolio.","Portfolio Searchの画面。AIによる文章生成から方針を転換し、ポートフォリオ内の情報を横断検索する機能として開発した。"])));
    $('.article-toc a').forEach((node,i) => setText(node, pick([["01  Introduction","01　はじめに"],["02  Initial concept","02　最初の構想"],["03  RAG and WebLLM","03　RAGとWebLLM"],["04  Generation issue","04　生成処理の問題"],["05  Changing direction","05　方針転換"],["06  Integration","06　統合と現在"],["07  Reflection","07　振り返り"]][i])));
    $('article.article-section h2').forEach((node,i) => setText(node, pick([["Introduction","はじめに"],["The original concept: an AI that understands the portfolio","最初の構想：ポートフォリオを理解するAI"],["Implementing RAG and WebLLM","RAGとWebLLMの実装"],["Search worked. Text generation did not.","検索は成功した。しかし、文章を生成できなかった"],["A change of direction: focusing on search instead of AI generation","方針転換：AI生成をやめ、検索に集中する"],["Integrating the Command Palette","Command Paletteへの統合"],["Reflection: redesigning around the goal","振り返り：目的に合わせて設計を見直す"]][i])));
    const groups = {
      intro: [
        ["The development of “Yumeuma AI for Portfolios” began with an idea: adding an AI that could answer questions about my projects and research.","ポートフォリオサイトに、自分の制作物や研究内容について質問できるAIを搭載したい。そんな構想から「夢馬AI for Portfolios」の開発は始まった。"],
        ["The goal was more than simply searching pages on the site. Visitors would ask questions in natural language, and the system would refer to portfolio content to generate relevant answers.","目指していたのは、サイト内のページを検索するだけの機能ではない。訪問者が自然な文章で質問すると、ポートフォリオに掲載された情報を参照し、その内容に沿った回答を生成するシステムだ。"],
        ["I initially planned to run an AI entirely in the browser by combining WebLLM and RAG. As implementation and testing progressed, however, the project took a different direction.","当初はWebLLMとRAGを組み合わせ、ブラウザ上だけでAIを動かすことを考えていた。しかし、実装と検証を進めるうちに、当初の構想とは異なる方向へ進むことになった。"]
      ],
      concept: [
        ["I considered structuring information about my profile, skills, projects, and research, then passing relevant information to an AI. RAG (Retrieval-Augmented Generation) was at the center of this idea.","プロフィール、スキル、制作物、研究内容などを構造化し、質問に関連する情報をAIに渡す仕組みを考えた。中心にあったのがRAG（Retrieval-Augmented Generation）だ。"],
        ["The planned process was to organize portfolio information as JSON, retrieve information relevant to a question, and provide the top results to an AI to generate an answer.","構想していた処理は、ポートフォリオの情報をJSON形式に整理し、質問に関連する情報を検索、上位の情報をAIに渡して回答を生成するというものだった。"],
        ["The data was to be organized in portfolio-data.json by project or topic. For in-browser inference, I considered WebLLM and WebGPU, with candidates including Qwen2.5-3B-Instruct for PCs and gemma-3-1b-it-q4f16_1-MLC for smartphones.","データはportfolio-data.jsonにまとめ、作品やトピックごとに整理する方針だった。ブラウザ内で推論するためにWebLLMとWebGPUを検討し、PC向けのQwen2.5-3B-Instruct、スマートフォン向けのgemma-3-1b-it-q4f16_1-MLCなどを候補としていた。"],
        ["These model choices and device-specific configurations were proposals under consideration; the candidates changed during implementation.","モデル選定や端末ごとの切り替え方は検討段階の案であり、実装時には候補が変化している。"]
      ],
      implementation: [
        ["I first worked on structuring portfolio information and building search. GitHub PR #12 introduced JSON-based data and a custom Japanese search engine.","まずポートフォリオ情報の構造化と検索機能に取り組んだ。GitHubのPR #12では、JSON形式のデータと独自の日本語検索エンジンを実装した。"],
        ["Next, PR #13 explored text generation with WebLLM. The design used a Web Worker for inference and WebGPU to run the model in the browser.","次にPR #13でWebLLMを利用した文章生成を試した。Web Workerで推論処理を行い、WebGPUを利用してブラウザ内でモデルを動かす構成である。"],
        ["The system retrieved up to three relevant records and assembled them as context for the AI. This was a lightweight RAG approach using lexical retrieval such as character N-grams, not embedding-based vector search with an embedding model or vector database.","検索エンジンから関連情報を最大3件取得し、AIに渡すコンテキストとして構成する方式を採用した。これは文字N-gramなどによる語彙的な検索を使った簡易的なRAGであり、Embeddingモデルやベクトルデータベースを利用したベクトル検索ではない。"]
      ],
      problem: [
        ["Testing in an actual browser environment showed that retrieving relevant information and assembling the context for the AI worked.","実際のブラウザ環境で検証した結果、質問に関連する情報を取得し、AIに渡すコンテキストを組み立てるところまでは動作した。"],
        ["However, AI text generation did not complete successfully. During testing, an “Object has already been disposed” error also appeared.","一方、その後のAIによる文章生成は正常に完了しなかった。検証時にはObject has already been disposedというエラーも発生した。"],
        ["The root cause could not be identified. No diagnostic result established whether the issue came from the browser, GPU, model, library, or another factor, so I cannot attribute it to any specific technology.","エラーの根本原因は特定できなかった。ブラウザ、GPU、モデル、ライブラリなど、どの要因に起因するのかを確定できる診断結果は得られていない。そのため、特定の技術が原因だったとは断定しない。"],
        ["Because generation was not reliable, it would not have been suitable for visitors to depend on. I therefore shifted focus from insisting on AI-generated responses to completing a search feature that worked consistently.","生成処理が安定しない状態では、訪問者が安心して利用できる機能にはならない。そこで、AIによる文章生成にこだわり続けるのではなく、確実に動作する検索機能を完成させる方向へ考えを切り替えた。"]
      ],
      pivot: [
        ["PR #15 changed the design to a search-only approach that no longer depended on WebLLM, WebGPU, or an inference Worker. I separated the search process from the AI assistant concept and developed it as an independent feature.","PR #15では、WebLLM、WebGPU、推論用Workerに依存しない検索専用の方式へ変更した。それまでAI案内システムの一部として考えていた検索処理を、独立した機能として整理し直した。"],
        ["The search engine combines Japanese character N-grams, synonym expansion, field-specific weighting, exact-match scoring, and relevance ranking.","検索エンジンは日本語の文字N-gram、同義語展開、フィールドごとの重み付け、完全一致を考慮したスコア調整、関連度ランキングを組み合わせている。"],
        ["The design prioritizes matches in titles and tags while also considering matches in summaries and body text. I considered libraries such as MiniSearch and Orama, but ultimately implemented the search logic myself.","タイトルやタグに一致する情報を優先しつつ、概要や本文などの一致も検索結果に反映する設計だ。MiniSearchやOramaも候補として検討したが、最終的には独自の検索処理を実装した。"]
      ],
      palette: [
        ["The search feature did not stop at becoming independent. It was later integrated into the Command Palette so visitors could search across the entire portfolio.","検索機能は独立しただけでは終わらなかった。その後、ポートフォリオ全体を横断して情報を探せるようにするため、Command Paletteへ統合した。"],
        ["It can now be opened with ⌘K or Ctrl+K to search Projects, Research, and Journal. Results are ranked by relevance and can be selected with the keyboard to open the corresponding page.","現在は⌘KまたはCtrl+Kで開き、Projects、Research、Journalの情報を横断して検索できる。検索結果は関連度順に表示され、キーボードで選択して目的のページへ移動できる。"],
        ["The search engine originally built to help an AI find information has become a shared interface for navigating information across the site.","AIに情報を探させるために作った検索エンジンは、現在ではサイト全体の情報へアクセスするための共通インターフェースとして利用されている。"]
      ],
      reflection: [
        ["Looking back, the final result is quite different from the original goal. But continuing to use the technology chosen at the beginning is not always the best option.","今回の開発を振り返ると、当初の目標と最終的な成果は大きく異なっている。しかし、最初に決めた技術を使い続けることが必ずしも最善とは限らない。"],
        ["The actual goal was to help visitors find information in my portfolio easily. AI-generated text was one possible means to that end. By separating the search engine and integrating it into the Command Palette, I was able to approach the same goal in a different way.","今回の目的は、訪問者がポートフォリオの情報を簡単に見つけられるようにすることだった。AIによる文章生成はそのための手段の一つだったが、検索エンジンを独立させ、Command Paletteに統合することで、別の形で目的に近づくことができた。"],
        ["A project that began with the idea of “building an AI” ultimately led to a custom search system. Testing, identifying problems, and revising a design to fit the goal are also important parts of development.","「AIを作ろう」と考えて始めた開発は、最終的に独自の検索システムへとたどり着いた。実際に検証し、問題を把握し、目的に合わせて設計を見直すことも、開発の重要な一部だと感じた。"]
      ]
    };
    Object.entries(groups).forEach(([id, paragraphs]) => {
      const section = document.getElementById(id);
      if (!section) return;
      $(':scope > p', section).forEach((node, i) => {
        const pair = paragraphs[i];
        if (pair) setText(node, pair[en ? 0 : 1]);
      });
    });
    setText($('.question-panel p')[0], pick(["Run a dedicated AI in the browser that can answer visitors’ questions using information from the portfolio.","ポートフォリオの情報を参照しながら、訪問者の質問に答える専用AIをブラウザ上で動かす。"]));
    const searchFeatures = [
      ["Japanese search using character N-grams","文字N-gramによる日本語検索"],
      ["Expanding search terms with a synonym dictionary","同義語辞書による検索語の拡張"],
      ["Field weighting for titles, tags, and other content","タイトルやタグなど、フィールドごとの重み付け"],
      ["Ranking based on exact matches and relevance","完全一致や関連度を考慮したランキング"],
      ["Search tests using Japanese queries","日本語クエリに対する検索テスト"]
    ];
    $('.article-section ul li').forEach((node,i) => { if (searchFeatures[i]) setText(node, searchFeatures[i][en ? 0 : 1]); });
    setText($('.note-panel p')[0], pick(["The root cause of the error could not be determined. No diagnostic evidence established whether it originated in the browser, GPU, model, library, or another component. I therefore do not claim that any particular technology was responsible.","エラーの根本原因は特定できなかった。ブラウザ、GPU、モデル、ライブラリなど、どの要因に起因するのかを確定できる診断結果は得られていない。そのため、特定の技術が原因だったとは断定しない。"]));
    $('table.data-table thead th').forEach((node,i) => setText(node, pick([["Content field","対象フィールド"],["Weight","重み"]][i] || ["",""])));
    $('table.data-table tbody tr').forEach((row,i) => {
      const cells = $('td', row);
      setText(cells[0], pick([["Title","タイトル"],["Tags","タグ"],["Summary","概要"],["Category","カテゴリ"],["Technologies","技術情報"],["Body","本文"]][i] || ["",""]));
    });
    $('.phase-card').forEach((card,i) => {
      const h = $('h3',card)[0], p = $('p',card)[0];
      const phases = [
        [["AI assistant concept","AI案内の構想"],["Structure portfolio information and plan a dedicated AI that answers questions.","ポートフォリオ情報を構造化し、質問に回答する専用AIを計画。"]],
        [["RAG / WebLLM testing","RAG / WebLLMの検証"],["Retrieval worked, but generation failed. The root cause remained unknown.","情報検索は動作したが、生成処理でエラーが発生。根本原因は特定できず。"]],
        [["Pivot to custom search","独自検索へ転換"],["Separate the search engine and integrate it into the Command Palette.","検索エンジンを独立させ、Command Paletteへ統合。"]]
      ];
      if (phases[i]) {
        setText(h, phases[i][0][en ? 0 : 1]);
        setText(p, phases[i][1][en ? 0 : 1]);
      }
    });
    const back = $('.back-link')[0];
    setText(back, pick(["← Back to Journal","← Journal一覧へ戻る"]));
    if (back) back.setAttribute('aria-label', en ? 'Back to Journal' : 'Journal一覧へ戻る');
    document.documentElement.lang = en ? 'en' : 'ja';
    const title = en ? 'From AI to Search | Yuma Eto' : 'AIを目指して、検索にたどり着くまで | Yuma Eto';
    document.title = title;
    const desc = en
      ? 'A development log of building a portfolio AI with WebLLM and RAG, then pivoting to a custom client-side search system.'
      : 'ポートフォリオ専用AIを構想し、WebLLM・RAGの検証を経て、独自のクライアントサイド検索へ設計を変更した開発記録。';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = desc;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = desc;
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = en ? 'en_US' : 'ja_JP';
    const structured = document.querySelector('script[type="application/ld+json"]');
    if (structured) {
      try {
        const data = JSON.parse(structured.textContent);
        data.headline = en ? 'From AI to Search' : 'AIを目指して、検索にたどり着くまで';
        data.description = desc;
        data.inLanguage = en ? 'en' : 'ja';
        structured.textContent = JSON.stringify(data);
      } catch (_) {}
    }
  }
  let current = 'ja';
  try { current = localStorage.getItem('language') || 'ja'; } catch (_) {}
  apply(current);
  window.addEventListener('site-language-change', event => apply(event.detail?.language || 'ja'));
  window.addEventListener('storage', event => {
    if (event.key === 'language') apply(event.newValue || 'ja');
  });
})();