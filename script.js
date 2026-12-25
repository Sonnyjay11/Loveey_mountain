(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const music=$('#bgMusic'),menu=$('#chapterMenu'),sections=$$('.scene-section');
const names=['START','A NOTE FROM ME','MT. KUPAPEY','MT. FATO','THE RIDGELINE','TWO DAYS','MESSAGES IN THE CLOUDS','A LETTER','THE NIGHT SKY','PHOTO KEEPSAKES','VOICE MESSAGE','MOST MEMORABLE'];
let current=0,started=false;const seenClouds=new Set(),seenStars=new Set();
function sound(on){if(on){music.play().then(()=>{started=true;$('#soundText').textContent='PLAYING';$('#soundToggle').setAttribute('aria-pressed','true');$('#soundToggle').setAttribute('aria-label','Pause our song');const status=$('#soundStatus');if(status)status.textContent='NOW PLAYING · A SONG FOR YOU';$('#equalizer')?.classList.add('playing');const whisper=$('#openingWhisper');if(whisper)whisper.textContent='There. A song playing while you read this. ♡'}).catch(()=>{$('#soundText').textContent='TAP TO PLAY';$('#soundToggle').setAttribute('aria-pressed','false')})}else{music.pause();$('#soundText').textContent='TAP TO PLAY';$('#soundToggle').setAttribute('aria-pressed','false');$('#soundToggle').setAttribute('aria-label','Play our song');const status=$('#soundStatus');if(status)status.textContent='SOUND OFF · READY WHEN YOU ARE';$('#equalizer')?.classList.remove('playing')}}
function renderDots(){const wrap=$('#pageDots');wrap.innerHTML='';sections.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className=i===current?'active':'';b.setAttribute('aria-label',`Go to ${names[i]}`);b.addEventListener('click',()=>go(i));wrap.append(b)})}
function go(i){i=Math.max(0,Math.min(sections.length-1,i));if(i===current)return;sections[current].classList.remove('active');current=i;sections[current].scrollTop=0;sections[current].classList.add('active');$('#readout').textContent=`${String(current+1).padStart(2,'0')} — ${String(sections.length).padStart(2,'0')}`;$('#pageName').textContent=names[current]||`PAGE ${current+1}`;$('#prevPage').disabled=current===0;$('#nextPage').disabled=current===sections.length-1;$('#nextPage').innerHTML=current===sections.length-1?'END <span>♡</span>':'<span>NEXT</span> →';$('#pageProgress').style.width=`${(current+1)/sections.length*100}%`;renderDots();menu.classList.remove('open');}
sections.forEach((s,i)=>{s.classList.toggle('active',i===0)});$('#pageName').textContent=names[0];$('#prevPage').disabled=true;$('#readout').textContent=`01 — ${String(sections.length).padStart(2,'0')}`;renderDots();
$('#prevPage').addEventListener('click',()=>go(current-1));$('#nextPage').addEventListener('click',()=>go(current+1));
$('#soundToggle').addEventListener('click',()=>sound(music.paused));$('#playMain')?.addEventListener('click',()=>sound(music.paused));
// Browsers may block sound on page load. Try once on arrival, then start on the first tap.
window.addEventListener('load',()=>{music.volume=.42;music.play().then(()=>{started=true;$('#soundText').textContent='PLAYING';$('#soundToggle').setAttribute('aria-pressed','true');$('#soundToggle').setAttribute('aria-label','Pause our song');$('#equalizer')?.classList.add('playing')}).catch(()=>{$('#soundText').textContent='TAP TO START'})},{once:true});
$('#beginJourney').addEventListener('click',()=>{if(!started)sound(true);go(1)});
$('.brand').addEventListener('click',e=>{e.preventDefault();if(!started)sound(true);go(0);const hint=$('#brandHint');if(hint){hint.textContent='PLAYING JUST FOR YOU ♡';setTimeout(()=>hint.textContent='A CORNER MADE FOR YOU',2600)}});
$('#menuToggle').addEventListener('click',()=>{const open=menu.classList.toggle('open');$('#menuToggle').classList.toggle('is-open',open);$('#menuToggle').setAttribute('aria-expanded',String(open));$('#menuToggle').setAttribute('aria-label',open?'Close chapter menu':'Open chapter menu')});
$$('.chapter-menu button').forEach(b=>b.addEventListener('click',()=>{const idx=b.dataset.target==='top'?0:sections.findIndex(s=>s.id===b.dataset.target);if(idx>=0)go(idx);$('#menuToggle').classList.remove('is-open');$('#menuToggle').setAttribute('aria-expanded','false');$('#menuToggle').setAttribute('aria-label','Open chapter menu')}));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!$('#menuToggle').contains(e.target)){menu.classList.remove('open');$('#menuToggle').classList.remove('is-open');$('#menuToggle').setAttribute('aria-expanded','false');$('#menuToggle').setAttribute('aria-label','Open chapter menu')}});
// Flip cards reveal their message on the reverse side.
$$('.orbit-card').forEach(card=>{const back=card.querySelector('.card-back b');back.textContent=card.dataset.reveal;card.addEventListener('click',()=>{const flip=!card.classList.contains('flipped');card.classList.toggle('flipped',flip);card.setAttribute('aria-expanded',String(flip))})});
const notes={kupapey:'Mt. Kupapey — I hope the sunrise was worth every step. Save that view in your memories, love. ♡',fato:'Mt. Fato — rocky paths, pine trees, and a view worth remembering. I hope you enjoyed every moment.',home:'And this is the place I keep saving for you: right here, in my arms. No trail required. ♡'};
$$('[data-map]').forEach(b=>b.addEventListener('click',()=>$('#mapResult').textContent=notes[b.dataset.map]));
$$('[data-cloud]').forEach((b,i)=>b.addEventListener('click',()=>{seenClouds.add(i);b.classList.add('found');b.textContent='♥';$('#cloudMessage').textContent=b.dataset.cloud;$('#cloudCount').textContent=`${seenClouds.size} / 3 found`;$('#cloudProgress').style.width=`${seenClouds.size/3*100}%`;if(seenClouds.size===3)$('#cloudMessage').textContent+=' You found every message. I miss you, Loveeey. ♡'}));
$('#letterSeal')?.addEventListener('click',()=>$('#letterObject')?.classList.add('open'));
$$('[data-star]').forEach((b,i)=>b.addEventListener('click',()=>{seenStars.add(i);b.classList.add('lit');$('#starMessage').textContent=b.dataset.star;$('#starCount').textContent=`${seenStars.size} / 4 lit`;if(seenStars.size===4)$('#starMessage').textContent+=' The constellation is complete. ♡'}));
const lightbox=$('#lightbox');$$('.photo-expand').forEach(b=>b.addEventListener('click',()=>{const img=b.parentElement.querySelector('img');if(!img.src)return;$('#lightboxImage').src=img.src;$('#lightboxImage').alt=img.alt;$('#lightboxCaption').textContent=img.alt;lightbox.classList.add('open')}));
function close(){lightbox.classList.remove('open');$('#lightboxImage').src=''}$('#closeLightbox').addEventListener('click',close);lightbox.addEventListener('click',e=>{if(e.target===lightbox)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();menu.classList.remove('open')}if(e.key==='ArrowRight'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName))go(current+1);if(e.key==='ArrowLeft'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName))go(current-1)});
$('#photoUpload')?.addEventListener('change',e=>{const grid=$('#uploadedGrid');grid.innerHTML='';[...e.target.files].slice(0,12).forEach(f=>{if(f.type.startsWith('image/')){const img=document.createElement('img');img.alt='Adventure memory';img.src=URL.createObjectURL(f);grid.append(img)}})});
const voice=$('#voiceMessage'),voicePlay=$('#voicePlay');
if(voice&&voicePlay){
 const fmt=t=>{if(!Number.isFinite(t))return '0:00';return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')};
 voicePlay.addEventListener('click',()=>{if(voice.paused){music.pause();voice.play().then(()=>{voicePlay.textContent='Ⅱ';$('#voiceState').textContent='PLAYING · JUST FOR YOU';$('#voiceWave').classList.add('playing')}).catch(()=>{$('#voiceHint').textContent='Add your recording as Loveeey_Voice_Message.mp3 beside index.html, then try again.'})}else voice.pause()});
 voice.addEventListener('timeupdate',()=>{$('#voiceProgress').style.width=(voice.duration?voice.currentTime/voice.duration*100:0)+'%';$('#voiceTime').textContent=fmt(voice.currentTime)});
 voice.addEventListener('ended',()=>{voicePlay.textContent='▶';$('#voiceState').textContent='MESSAGE FINISHED · PLAY AGAIN';$('#voiceWave').classList.remove('playing')});
 voice.addEventListener('pause',()=>{voicePlay.textContent='▶';if(!voice.ended)$('#voiceState').textContent='PAUSED · TAKE YOUR TIME';$('#voiceWave').classList.remove('playing')});
 voice.addEventListener('error',()=>{$('#voiceHint').textContent='Your voice recording is not in the ZIP yet. Add Loveeey_Voice_Message.mp3 beside index.html.'});
}
$('#songReplay')?.addEventListener('click',()=>{if(voice)voice.pause();sound(true)});
$('#memoryReveal')?.addEventListener('click',()=>{const note=$('#memoryNote');const open=note.hidden;note.hidden=!open;$('#memoryReveal').setAttribute('aria-expanded',String(open));$('#memoryReveal').textContent=open?'KEEP THIS CLOSE, LOVEEY ♡':'THERE\'S ONE MORE THING I WANT YOU TO KEEP ♡'});
let timer=null,done=false;const hug=$('#hugButton');function hold(e){e.preventDefault();if(done)return;hug.textContent='KEEP HOLDING…';timer=setTimeout(()=>{done=true;$('#hugResult').textContent='HUG DELIVERED. Imagine me holding you close, Loveeey. I missed you so much. 🥹♡';hug.textContent='A BIG HUG FOR LOVEEY ♡'},1400)}function release(){clearTimeout(timer);if(!done)hug.textContent='PRESS AND HOLD FOR A HUG'}hug.addEventListener('pointerdown',hold);['pointerup','pointerleave','pointercancel'].forEach(x=>hug.addEventListener(x,release));$('#backToTop')?.addEventListener('click',()=>go(0));

// Small pocket notes: she can open the one she needs in that moment.
const pocketNotes={
 miss:'If you miss me, just remember I am probably smiling at my phone thinking about you too. I wish I could be beside you right now, but until then, consider this a hug from your Potato. ♡',
 tired:'Love, pahinga ka muna ha? You do not have to do everything all at once. I am proud of you, even on the days when all you manage to do is get through the day. I wish I could fix your pillow and give you a proper hug.',
 smile:'Quick reminder: you are cute. Yes, even when you are makulit. Especially then, actually. I hope this made you smile because making you smile is one of my favorite things. — Potato ♡'
};
$$('[data-pocket]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-pocket]').forEach(x=>x.classList.toggle('selected',x===b));
  const out=$('#pocketMessage');out.textContent=pocketNotes[b.dataset.pocket]||'';out.classList.remove('note-pop');void out.offsetWidth;out.classList.add('note-pop');
}));
// A playful kiss button makes a small burst without blocking page navigation.
$('#kissButton')?.addEventListener('click',()=>{
 const host=$('#home');const result=$('#kissResult');result.textContent='Kiss received. Sending you three more. Mwah, mwah, mwah! 😘';
 for(let i=0;i<9;i++){const h=document.createElement('span');h.className='kiss-float';h.textContent=['♡','♥','😘'][i%3];h.style.left=(12+Math.random()*76)+'%';h.style.setProperty('--drift',(Math.random()*90-45)+'px');h.style.setProperty('--delay',(Math.random()*.28)+'s');host.append(h);setTimeout(()=>h.remove(),1900)}
});
// Voice message progress is seekable by tapping the progress line.
const voiceTrack=$('.voice-progress');
if(voice&&voiceTrack){voiceTrack.setAttribute('role','slider');voiceTrack.setAttribute('tabindex','0');voiceTrack.setAttribute('aria-label','Voice message position');
 const seek=e=>{if(!Number.isFinite(voice.duration)||!voice.duration)return;const r=voiceTrack.getBoundingClientRect();const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));voice.currentTime=x*voice.duration};
 voiceTrack.addEventListener('click',seek);voiceTrack.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)&&Number.isFinite(voice.duration)){e.preventDefault();voice.currentTime=Math.max(0,Math.min(voice.duration,voice.currentTime+(e.key==='ArrowRight'?5:-5)))}});
}

// Touch swipes change chapters only when the gesture is clearly horizontal.
let sx=0,sy=0;document.addEventListener('touchstart',e=>{if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});document.addEventListener('touchend',e=>{if(!sx&&!sy)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.35){if(dx<0)go(current+1);else go(current-1)}sx=sy=0},{passive:true});
$$('img').forEach(img=>img.addEventListener('error',()=>{img.style.display='none';img.parentElement.classList.add('photo-error')}));
})();