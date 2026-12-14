const ME='daniele.celestino.95@gmail.com', H=3600e3, BUF=H/2, TAG='Call · ';
const out=o=>ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
function free(){
  const now=Date.now(), cal=CalendarApp.getDefaultCalendar(), res=[];
  const ev=cal.getEvents(new Date(now),new Date(now+61*24*H)).filter(e=>e.getMyStatus()!==CalendarApp.GuestStatus.NO)
    .map(e=>({a:e.getStartTime().getTime(),b:e.getEndTime().getTime(),mine:e.getTitle().startsWith(TAG),day:e.getStartTime().toDateString()}));
  for(let i=0;i<=60;i++){
    const d=new Date(now+i*24*H); if(d.getDay()%6===0) continue;
    if(ev.filter(e=>e.mine&&e.day===d.toDateString()).length>=4) continue;
    for(let m=540;m+60<=1080;m+=90){
      const s=new Date(d).setHours(0,m,0,0);
      if(s<now+12*H||s>now+60*24*H) continue;
      if(!ev.some(e=>e.a<s+H+BUF&&e.b>s-BUF)) res.push(new Date(s).toISOString());
    }
  }
  return res;
}
function doGet(){return out({slots:free()})}
function doPost(x){
  const lock=LockService.getScriptLock(); lock.waitLock(20000);
  try{
    const q=JSON.parse(x.postData.contents);
    if(q.web||!/^\S+@\S+\.\S+$/.test(q.email)) return out({ok:false});
    // Freno anti-abuso: massimo circa 5 invii l'ora in totale
    const c=CacheService.getScriptCache(), n=Number(c.get('n'))||0;
    if(n>=5) return out({ok:false});
    c.put('n',String(n+1),3600);
    const name=String(q.name).slice(0,80), subj=String(q.subject).slice(0,120);
    if(q.type==='book'){
      if(!free().includes(q.start)) return out({ok:false});
      Calendar.Events.insert({summary:TAG+name,description:subj,
        start:{dateTime:q.start},end:{dateTime:new Date(Date.parse(q.start)+H).toISOString()},
        attendees:[{email:q.email}],
        conferenceData:{createRequest:{requestId:Utilities.getUuid(),conferenceSolutionKey:{type:'hangoutsMeet'}}}
      },'primary',{conferenceDataVersion:1,sendUpdates:'all'});
    }
    MailApp.sendEmail({to:ME,replyTo:q.email,subject:'[Sito] '+subj,
      body:name+' <'+q.email+'>\n\n'+(q.type==='book'?'Appuntamento: '+new Date(q.start):String(q.message).slice(0,4000))});
    return out({ok:true});
  }finally{lock.releaseLock()}
}
