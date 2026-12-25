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
    $('.article-toc a').forEach((node,i) => setText(node, pick([["01  Introduction","01　はじめに"],["02  Initial concept","02　最初の構想"],["03  RAG and WebLLM","03　RAGとWebLLM"],["04  Generation issue","04　生成処理の問題"],["05  Changing direction","05　方針転換"],["06  Integration","06　統合と現在"],["07  Reflection","07　振り返り"]][i])));
    $('article.article-section h2').forEach((node,i) => setText(node, pick([["Introduction","はじめに"],["The original concept: an AI that understands the portfolio","最初の構想：ポートフォリオを理解するAI"],["Implementing RAG and WebLLM","RAGとWebLLMの実装"],["Search worked. Text generation did not.","検索は成功した。しかし、文章を生成できなかった"],["A change of direction: focusing on search instead of AI generation","方針転換：AI生成をやめ、検索に集中する"],["Integrating the Command Palette","Command Paletteへの統合"],["Reflection: redesigning around the goal","振り返り：目的に合わせて設計を見直す"]][i])));
    const groups = {"intro":["The development of “Yumeuma AI for Portfolios” began with an idea: adding an AI that could answer questions about my projects and research.","The goal was more than simply searching pages on the site. Visitors would ask questions in natural language, and the system would refer to portfolio content to generate relevant answers.","I initially planned to run an AI entirely in the browser by combining WebLLM and RAG. As implementation and testing progressed, however, the project took a different direction."],"concept":["I considered structuring information about my profile, skills, projects, and research, then passing relevant information to an AI. RAG (Retrieval-Augmented Generation) was at the center of this idea.","The planned process was to organize portfolio information as JSON, retrieve information relevant to a question, and provide the top results to an AI to generate an answer.","The data was to be organized in portfolio-data.json by project or topic. For in-browser inference, I considered WebLLM and WebGPU, with candidates including Qwen2.5-3B-Instruct for PCs and gemma-3-1b-it-q4f16_1-MLC for smartphones.","These model choices and device-specific configurations were proposals under consideration; the candidates changed during implementation."],"implementation":["I first worked on structuring portfolio information and building search. GitHub PR #12 introduced JSON-based data and a custom Japanese search engine.","Next, PR #13 explored text generation with WebLLM. The design used a Web Worker for inference and WebGPU to run the model in the browser.","The system retrieved up to three relevant records and assembled them as context for the AI. This was a lightweight RAG approach using lexical retrieval such as character N-grams, not embedding-based vector search with an embedding model or vector database."],"problem":["Testing in an actual browser environment showed that retrieving relevant information and assembling the context for the AI worked.","However, AI text generation did not complete successfully. During testing, an “Object has already been disposed” error also appeared.","The root cause could not be identified. No diagnostic result established whether the issue came from the browser, GPU, model, library, or another factor, so I cannot attribute it to any specific technology.","Because generation was not reliable, it would not have been suitable for visitors to depend on. I therefore shifted focus from insisting on AI-generated responses to completing a search feature that worked consistently."],"pivot":["PR #15 changed the design to a search-only approach that no longer depended on WebLLM, WebGPU, or an inference Worker. I separated the search process from the AI assistant concept and developed it as an independent feature.","The search engine combines Japanese character N-grams, synonym expansion, field-specific weighting, exact-match scoring, and relevance ranking.","The design prioritizes matches in titles and tags while also considering matches in summaries and body text. I considered libraries such as MiniSearch and Orama, but ultimately implemented the search logic myself."],"palette":["The search feature did not stop at becoming independent. It was later integrated into the Command Palette so visitors could search across the entire portfolio.","It can now be opened with ⌘K or Ctrl+K to search Projects, Research, and Journal. Results are ranked by relevance and can be selected with the keyboard to open the corresponding page.","The search engine originally built to help an AI find information has become a shared interface for navigating information across the site."],"reflection":["Looking back, the final result is quite different from the original goal. But continuing to use the technology chosen at the beginning is not always the best option.","The actual goal was to help visitors find information in my portfolio easily. AI-generated text was one possible means to that end. By separating the search engine and integrating it into the Command Palette, I was able to approach the same goal in a different way.","A project that began with the idea of “building an AI” ultimately led to a custom search system. Testing, identifying problems, and revising a design to fit the goal are also important parts of development."]};
    Object.entries(groups).forEach(([id, values]) => {
      const section = document.getElementById(id);
      if (!section) return;
      $(':scope > p', section).forEach((node,i) => setText(node, values[i]));
    });
    setText($('.question-panel p')[0], pick(["Run a dedicated AI in the browser that can answer visitors’ questions using information from the portfolio.","ポートフォリオの情報を参照しながら、訪問者の質問に答える専用AIをブラウザ上で動かす。"]));
    $('.article-section ul li').forEach((node,i) => setText(node, ["Japanese search using character N-grams","Expanding search terms with a synonym dictionary","Field weighting for titles, tags, and other content","Ranking based on exact matches and relevance","Search tests using Japanese queries"][i]));
    setText($('.note-panel p')[0], ["The root cause of the error could not be determined. No diagnostic evidence established whether it originated in the browser, GPU, model, library, or another component. I therefore do not claim that any particular technology was responsible."][0]);
    $('table.data-table thead th').forEach((node,i) => setText(node, ["Content field","Weight"][i]));
    $('table.data-table tbody tr').forEach((row,i) => {
      const cells = $('td', row);
      setText(cells[0], ["Title","Tags","Summary","Category","Technologies","Body"][i]);
    });
    $('.phase-card').forEach((card,i) => {
      const h = $('h3',card)[0], p = $('p',card)[0];
      setText(h, [["AI assistant concept","Structure portfolio information and plan a dedicated AI that answers questions."],["RAG / WebLLM testing","Retrieval worked, but generation failed. The root cause remained unknown."],["Pivot to custom search","Separate the search engine and integrate it into the Command Palette."]][i][0]);
      setText(p, [["AI assistant concept","Structure portfolio information and plan a dedicated AI that answers questions."],["RAG / WebLLM testing","Retrieval worked, but generation failed. The root cause remained unknown."],["Pivot to custom search","Separate the search engine and integrate it into the Command Palette."]][i][1]);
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