(() => {
 const form=document.getElementById('feedbackForm');
 if(!form)return;

 // Formspree endpoint for the mysite feedback form.
 const FORMSPREE_ENDPOINT='https://formspree.io/f/xeakawrz';
 const status=document.getElementById('feedbackStatus');
 const submit=document.getElementById('feedbackSubmit');

 const detectBrowser=()=>{
  const ua=navigator.userAgent||'';
  if(/Edg\//.test(ua))return'Microsoft Edge';
  if(/OPR\//.test(ua))return'Opera';
  if(/Firefox\//.test(ua))return'Firefox';
  if(/CriOS\//.test(ua))return'Chrome (iOS)';
  if(/FxiOS\//.test(ua))return'Firefox (iOS)';
  if(/Chrome\//.test(ua))return'Chrome';
  if(/Safari\//.test(ua))return'Safari';
  return'判定できません';
 };

 const detectOS=()=>{
  const ua=navigator.userAgent||'';
  const platform=navigator.userAgentData?.platform||navigator.platform||'';
  if(/iPhone|iPad|iPod/.test(ua)||(platform==='MacIntel'&&navigator.maxTouchPoints>1))return'iOS / iPadOS';
  if(/Android/i.test(ua))return'Android';
  if(/Windows/i.test(ua)||/Win/i.test(platform))return'Windows';
  if(/Mac/i.test(ua)||/macOS/i.test(platform))return'macOS';
  if(/CrOS/i.test(ua))return'ChromeOS';
  if(/Linux/i.test(ua)||/Linux/i.test(platform))return'Linux';
  return'判定できません';
 };

 // Prefer the same-site page the visitor came from; fall back to this page.
 const sourcePage=(()=>{
  try{
   return document.referrer&&new URL(document.referrer).origin===location.origin
    ?document.referrer
    :location.href;
  }catch(_){return location.href;}
 })();

 const fillMetadata=()=>{
  document.getElementById('feedbackBrowser').value=detectBrowser();
  document.getElementById('feedbackOS').value=detectOS();
  document.getElementById('feedbackPageURL').value=sourcePage;
  document.getElementById('feedbackSubmittedAt').value=new Date().toISOString();
 };
 fillMetadata();
 // Pre-fill the issue URL with the page currently being viewed; visitors can edit it.
 const issueURLField=document.getElementById('feedbackIssueURL');
 if(issueURLField)issueURLField.value=location.href;

 form.addEventListener('submit',async event=>{
  event.preventDefault();
  status.className='feedback-status';
  status.textContent='';

  if(!form.reportValidity())return;
  if(form.elements._gotcha.value)return;

  const turnstileToken=form.querySelector('[name="cf-turnstile-response"]')?.value;
  if(!turnstileToken){
   status.classList.add('is-error');
   status.textContent='人間確認の読み込みが完了していません。少し待ってから、もう一度お試しください。';
   return;
  }

  submit.disabled=true;
  submit.textContent='送信しています…';
  fillMetadata();

  try{
   const response=await fetch(FORMSPREE_ENDPOINT,{
    method:'POST',
    body:new FormData(form),
    headers:{Accept:'application/json'}
   });
   const result=await response.json().catch(()=>({}));

   if(!response.ok){
    const detail=Array.isArray(result.errors)
     ?result.errors.map(error=>error.message).filter(Boolean).join(' ')
     :'';
    throw new Error(detail||'Formspreeへの送信に失敗しました。');
   }

   form.reset();
   if(issueURLField)issueURLField.value=location.href;
   status.classList.add('is-success');
   status.textContent='送信ありがとうございました。フィードバックを受け付けました。';
  }catch(error){
   status.classList.add('is-error');
   status.textContent=error.message==='Failed to fetch'
    ?'通信に失敗しました。ネットワークを確認して、もう一度お試しください。'
    :error.message||'送信に失敗しました。もう一度お試しください。';
  }finally{
   if(window.turnstile)window.turnstile.reset();
   submit.disabled=false;
   submit.innerHTML='フィードバックを送信する <span aria-hidden="true">↗</span>';
   fillMetadata();
  }
 });
})();