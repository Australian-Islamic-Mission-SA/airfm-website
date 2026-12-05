// Chooses settings by hostname. No hardcoded endpoints in pages.
(function(){
  var h=location.hostname;
  // Production is airfm.com.au (and www). Everything else (*.workers.dev, *.previews.airfm.com.au, localhost) is non-production.
  var prod=(h==='airfm.com.au'||h==='www.airfm.com.au');
  window.AIRFM_CONFIG={
    env:prod?'production':'staging',
    eventsUrl:'/data/events.json',
    streamUrl:null // see /assets/js/player.js; real stream URL is TODO
  };
  if(!prod){ // keep staging and preview builds out of search engines
    var m=document.createElement('meta');m.name='robots';m.content='noindex, nofollow';
    document.head.appendChild(m);
  }
})();
