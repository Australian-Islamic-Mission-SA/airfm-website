(function(){
  var box=document.getElementById('events'),prog=document.getElementById('program');
  if(!box)return;
  fetch(window.AIRFM_CONFIG.eventsUrl).then(function(r){return r.json();}).then(function(d){
    if(prog&&d.program){
      prog.innerHTML='';
      var tr=document.createElement('tr');
      [d.program.day,d.program.time,d.program.name].forEach(function(t){
        var td=document.createElement('td');td.textContent=t;tr.appendChild(td);});
      prog.appendChild(tr);
    }
    var today=new Date().toLocaleDateString('en-CA',{timeZone:'Australia/Adelaide'});
    var list=(d.events||[]).filter(function(e){return e.date>=today;})
      .sort(function(a,b){return a.date<b.date?-1:1;});
    if(!list.length){box.textContent='No events listed yet. Check back soon.';return;}
    var ul=document.createElement('ul');ul.className='events';
    list.forEach(function(e){
      var li=document.createElement('li'),h=document.createElement('h3'),p=document.createElement('p');
      h.textContent=e.title;
      var dt=new Date(e.date+'T00:00:00').toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
      p.textContent=[dt,e.time,e.location].filter(Boolean).join(' · ');
      li.appendChild(h);li.appendChild(p);
      if(e.details){var q=document.createElement('p');q.textContent=e.details;li.appendChild(q);}
      ul.appendChild(li);
    });
    box.innerHTML='';box.appendChild(ul);
  }).catch(function(){box.textContent='Events could not be loaded. Please try again later.';});
})();
