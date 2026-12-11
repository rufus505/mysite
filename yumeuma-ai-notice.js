(() => {
  const init = () => {
    const dialog = document.getElementById('zeroGpuNotice');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    const closeButton = document.getElementById('zeroGpuNoticeClose');
    const continueButton = document.getElementById('zeroGpuNoticeContinue');
    const registerLink = document.getElementById('zeroGpuRegister');
    const storageKey = 'yumeuma-ai-zerogpu-notice-dismissed-v1';

    const translations = {
      ja: {
        eyebrow: 'INFORMATION / ZERO-GPU',
        kicker: 'ABOUT HUGGING FACE',
        title: '夢馬AIを、もっと自由に。',
        body: '夢馬AIでは、Hugging FaceのZeroGPUを利用しています。Hugging Faceにログインせずに利用する場合、GPUの利用時間には制限があります。',
        freeAccount: '無料アカウントのご案内',
        detail: 'Hugging Faceの無料アカウントを登録・ログインすると、利用可能時間が増える場合があります。利用可能時間はアカウントやサービス側の条件によって異なります。',
        register: 'Hugging Faceに無料登録する',
        continue: '今は登録せずに利用する',
        footnote: '閉じると、このブラウザでは次回以降自動表示されません。',
        close: '閉じる'
      },
      en: {
        eyebrow: 'INFORMATION / ZERO-GPU',
        kicker: 'ABOUT HUGGING FACE',
        title: 'Enjoy more time with Yuma AI.',
        body: 'Yuma AI runs on Hugging Face ZeroGPU. If you use it without signing in to Hugging Face, your available GPU time is limited.',
        freeAccount: 'About free accounts',
        detail: 'Creating and signing in to a free Hugging Face account may increase your available usage time. Actual limits depend on your account and Hugging Face service conditions.',
        register: 'Create a free Hugging Face account',
        continue: 'Continue without registering',
        footnote: 'After you close this notice, it will not appear automatically again in this browser.',
        close: 'Close'
      }
    };

    const applyLanguage = () => {
      const language = document.documentElement.lang === 'en' ? 'en' : 'ja';
      const copy = translations[language];
      dialog.querySelectorAll('[data-notice-i18n]').forEach((element) => {
        const value = copy[element.dataset.noticeI18n];
        if (value) element.textContent = value;
      });
      closeButton.setAttribute('aria-label', copy.close);
    };

    const dismiss = () => {
      try { localStorage.setItem(storageKey, '1'); } catch (_) {}
      if (dialog.open) dialog.close();
    };

    closeButton.addEventListener('click', dismiss);
    continueButton.addEventListener('click', dismiss);
    registerLink.addEventListener('click', dismiss);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dismiss();
    });
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      dismiss();
    });

    applyLanguage();
    new MutationObserver(applyLanguage).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang']
    });

    let alreadyDismissed = false;
    try { alreadyDismissed = localStorage.getItem(storageKey) === '1'; } catch (_) {}
    if (!alreadyDismissed) {
      window.requestAnimationFrame(() => {
        if (!dialog.open) dialog.showModal();
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
