// Placeholder live-stream player. Set data-stream on #player (in listen/index.html)
// to the real stream URL when the station provides it.
(function(){
  var p=document.getElementById('player');if(!p)return;
  var url=p.getAttribute('data-stream'),a=document.getElementById('audio'),m=document.getElementById('player-msg');
  if(url){a.src=url;m.textContent='Live stream. Press play to listen.';}
  else{a.setAttribute('disabled','');}
})();
