(() => {
 const form=document.getElementById('feedbackForm'); if(!form)return;
 // Replace YOUR_FORM_ID with the form ID issued by Formspree before publishing.
 const FORMSPREE_ENDPOINT='https://formspree.io/f/YOUR_FORM_ID';
 const status=document.getElementById('feedbackStatus'),submit=document.getElementById('feedbackSubmit');
 const browser=()=>{const ua=navigator.userAgent||'';if(/Edg\//.test(ua))return'Microsoft Edge';if(/OPR\//.test(ua))return'Opera';if(/Firefox\//.test(ua))return'Firefox';if(/CriOS\//.test(ua))return'Chrome (iOS)';if(/FxiOS\//.test(ua))return'Firefox (iOS)';if(/Chrome\//.test(ua))return'Chrome';if(/Safari\//.test(ua))return'Safari';return'判定できません';};
 const os=()=>{const ua=navigator.userAgent||'',p=navigator.userAgentData?.platform||navigator.platform||'';if(/iPhone|iPad|iPod/.test(ua)||(p==='MacIntel'&&navigator.maxTouchPoints>1))return'iOS / iPadOS';if(/Android/i.test(ua))return'Android';if(/Windows/i.test(ua)||/Win/i.test(p))return'Windows';if(/Mac/i.test(ua)||/macOS/i.test(p))return'macOS';if(/CrOS/i.test(ua))return'ChromeOS';if(/Linux/i.test(ua)||/Linux/i.test(p))return'Linux';return'判定できません';};
 const source=(()=>{try{return document.referrer&&new URL(document.referrer).origin===location.origin?document.referrer:location.href;}catch(_){return location.href;}})();
 const fill=()=>{document.getElementById('feedbackBrowser').value=browser();document.getElementById('feedbackOS').value=os();document.getElementById('feedbackPageURL').value=source;document.getElementById('feedbackSubmittedAt').value=new Date().toISOString();};fill();
 form.addEventListener('submit',async e=>{e.preventDefault();status.className='feedback-status';status.textContent='';if(!form.reportValidity())return;if(form.elements._gotcha.value)return;
 if(FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')){status.classList.add('is-error');status.textContent='送信先の設定が完了していません。FormspreeのフォームIDを設定後にご利用いただけます。';return;}
 submit.disabled=true;submit.textContent='送信しています…';fill();
 try{const res=await fetch(FORMSPREE_ENDPOINT,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!res.ok)throw new Error('Form submission failed');form.reset();status.classList.add('is-success');status.textContent='送信ありがとうございました。フィードバックを受け付けました。';}
 catch(_){status.classList.add('is-error');status.textContent='送信に失敗しました。通信環境を確認して、もう一度お試しください。';}
 finally{submit.disabled=false;submit.innerHTML='フィードバックを送信する <span aria-hidden="true">↗</span>';fill();}
 });
})();