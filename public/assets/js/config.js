// Chooses settings by hostname. No hardcoded endpoints in pages.
(function(){
  var h=location.hostname;
  // Production is airfm.com.au (and www). Everything else (*.workers.dev, *.previews.airfm.com.au, localhost) is non-production.
  var prod=(h==='airfm.com.au'||h==='www.airfm.com.au');
  window.AIRFM_CONFIG={
    env:prod?'production':'staging',
    eventsUrl:'/data/events.json',
    // PLACEHOLDER: contact form backend URL. null = backend not built yet, so the form
    // shows a friendly "not available yet" message and sends nothing. Set per environment
    // when the backend exists. Contract: docs/contact-form-contract.md
    contactEndpoint:null, // e.g. prod?'https://[api-host]/contact':'https://[staging-api-host]/contact'
    turnstileSiteKey:null, // PLANNED: Cloudflare Turnstile site key (use the matching test/real key per environment)
    streamUrl:null // see /assets/js/player.js; real stream URL is TODO
  };
  if(!prod){ // keep staging and preview builds out of search engines
    var m=document.createElement('meta');m.name='robots';m.content='noindex, nofollow';
    document.head.appendChild(m);
  }
})();
