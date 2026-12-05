// Contact form: validation, submit and status messages.
// Endpoint comes from config.js (AIRFM_CONFIG.contactEndpoint). Contract: docs/contact-form-contract.md
(function(){
  var form=document.getElementById('contact-form');
  if(!form)return;
  var cfg=window.AIRFM_CONFIG||{};
  var status=document.getElementById('form-status');
  var btn=document.getElementById('cf-submit');
  var LIMITS={name:100,email:254,message:2000,minMessage:10};
  var TYPES=['general','volunteer','sponsorship','technical','other'];
  var f={name:form.elements.name,email:form.elements.email,type:form.elements.enquiryType,message:form.elements.message,hp:form.elements.website};

  var count=document.getElementById('cf-message-count');
  f.message.addEventListener('input',function(){count.textContent=f.message.value.length+' of '+LIMITS.message+' characters';});

  function setErr(el,msg){
    var p=document.getElementById(el.id+'-err');
    if(msg){p.textContent=msg;p.hidden=false;el.setAttribute('aria-invalid','true');}
    else{p.textContent='';p.hidden=true;el.removeAttribute('aria-invalid');}
  }
  function validate(){
    var bad=[],v;
    v=f.name.value.trim();
    var m=!v?'Please enter your name.':(v.length>LIMITS.name?'Name must be '+LIMITS.name+' characters or fewer.':'');
    setErr(f.name,m);if(m)bad.push(f.name);
    v=f.email.value.trim();
    m=!v?'Please enter your email address.':(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||v.length>LIMITS.email?'Please enter a valid email address, like name@example.com.':'');
    setErr(f.email,m);if(m)bad.push(f.email);
    m=TYPES.indexOf(f.type.value)<0?'Please choose what your enquiry is about.':'';
    setErr(f.type,m);if(m)bad.push(f.type);
    v=f.message.value.trim();
    m=v.length<LIMITS.minMessage?'Please write a message of at least '+LIMITS.minMessage+' characters.':(v.length>LIMITS.message?'Message must be '+LIMITS.message+' characters or fewer.':'');
    setErr(f.message,m);if(m)bad.push(f.message);
    return bad;
  }
  function show(kind,text){
    status.className='form-status '+kind;status.textContent=text;status.hidden=false;status.focus();
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    status.hidden=true;
    var bad=validate();
    if(bad.length){show('error','Please fix the '+bad.length+(bad.length>1?' fields':' field')+' marked below.');bad[0].focus();return;}
    // Honeypot filled: pretend success, send nothing.
    if(f.hp.value){show('ok','Thank you. Your message has been sent.');form.reset();return;}
    if(!cfg.contactEndpoint){
      show('info','Our online contact form is not switched on yet, so your message has not been sent. Please try again soon, or use the contact details on this page.');
      return;
    }
    var payload={
      name:f.name.value.trim(),
      email:f.email.value.trim(),
      enquiryType:f.type.value,
      message:f.message.value.trim(),
      website:f.hp.value, // honeypot, always empty here
      turnstileToken:getTurnstileToken(),
      pageUrl:location.pathname
    };
    btn.disabled=true;btn.textContent='Sending…';
    var ctl=window.AbortController?new AbortController():null;
    var timer=setTimeout(function(){if(ctl)ctl.abort();},15000);
    fetch(cfg.contactEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ctl?ctl.signal:undefined})
      .then(function(r){return r.json().catch(function(){return {};}).then(function(b){return {status:r.status,body:b};});})
      .then(function(res){
        if(res.status>=200&&res.status<300){
          show('ok','Thank you. Your message has been sent and a volunteer will reply soon.');form.reset();count.textContent='0 of '+LIMITS.message+' characters';
        }else if(res.status===400&&res.body&&res.body.fields){
          Object.keys(res.body.fields).forEach(function(k){var el={name:f.name,email:f.email,enquiryType:f.type,message:f.message}[k];if(el)setErr(el,res.body.fields[k]);});
          show('error','Please check the fields marked below.');
        }else if(res.status===429){
          show('error','Too many messages from your connection. Please wait a few minutes and try again.');
        }else{
          show('error','Sorry, something went wrong and your message was not sent. Please try again later.');
        }
      })
      .catch(function(){show('error','We could not reach the server. Please check your connection and try again.');})
      .then(function(){clearTimeout(timer);btn.disabled=false;btn.textContent='Send message';});
  });

  // PLANNED: Cloudflare Turnstile. When wired, render the widget into #turnstile-slot using
  // cfg.turnstileSiteKey and return its token here. Until then this returns null and is omitted by the backend check.
  function getTurnstileToken(){
    var el=form.querySelector('[name="cf-turnstile-response"]');
    return el?el.value:null;
  }
})();
