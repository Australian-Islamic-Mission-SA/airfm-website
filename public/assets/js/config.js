// Chooses settings by hostname. No hardcoded endpoints in pages.
(function(){
  var h=location.hostname;
  var prod=(h==='airfm.com.au'||h==='www.airfm.com.au'); // TODO: confirm production domain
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
