(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const music=$('#bgMusic'),menu=$('#chapterMenu'),sections=$$('.scene-section');
const names=['SIMULA','MENSAHE KO','MT. KUPAPEY','MT. FATO','ANG DALAWANG BUNDOK','DALAWANG ARAW','MGA MENSAHE SA ULAP','ANG LIHAM','LANGIT NATIN','MGA LITRATO','BOSES KO','PINAKA-MEMORABLE'];
let current=0,started=false;const seenClouds=new Set(),seenStars=new Set();
function sound(on){if(on){music.play().then(()=>{started=true;$('#soundText').textContent='TUMUTUGTOG';$('#soundToggle').setAttribute('aria-pressed','true');$('#soundToggle').setAttribute('aria-label','I-pause ang kanta natin');const status=$('#soundStatus');if(status)status.textContent='TUMUTUGTOG · PARA SA’YO' ;$('#equalizer')?.classList.add('playing');const whisper=$('#openingWhisper');if(whisper)whisper.textContent='Ayan, may tugtog na habang binabasa mo ’to. ♡'}).catch(()=>{$('#soundText').textContent='PINDUTIN PARA TUMUGTOG';$('#soundToggle').setAttribute('aria-pressed','false')})}else{music.pause();$('#soundText').textContent='PINDUTIN PARA TUMUGTOG';$('#soundToggle').setAttribute('aria-pressed','false');$('#soundToggle').setAttribute('aria-label','Patugtugin ang kanta natin');const status=$('#soundStatus');if(status)status.textContent='NAKA-OFF · IKAW ANG BAHALA KUNG KAILAN' ;$('#equalizer')?.classList.remove('playing')}}
function renderDots(){const wrap=$('#pageDots');wrap.innerHTML='';sections.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className=i===current?'active':'';b.setAttribute('aria-label',`Go to ${names[i]}`);b.addEventListener('click',()=>go(i));wrap.append(b)})}
function go(i){i=Math.max(0,Math.min(sections.length-1,i));if(i===current)return;sections[current].classList.remove('active');current=i;sections[current].scrollTop=0;sections[current].classList.add('active');$('#readout').textContent=`${String(current+1).padStart(2,'0')} — ${String(sections.length).padStart(2,'0')}`;$('#pageName').textContent=names[current]||`PAGE ${current+1}`;$('#prevPage').disabled=current===0;$('#nextPage').disabled=current===sections.length-1;$('#nextPage').innerHTML=current===sections.length-1?'WAKAS <span>♡</span>':'<span>SUNOD</span> →';$('#pageProgress').style.width=`${(current+1)/sections.length*100}%`;renderDots();menu.classList.remove('open');$('#menuToggle').classList.remove('is-open');$('#menuToggle').setAttribute('aria-expanded','false');$('#menuToggle').setAttribute('aria-label','Buksan ang mga pahina');}
sections.forEach((s,i)=>{s.classList.toggle('active',i===0)});$('#pageName').textContent=names[0];$('#prevPage').disabled=true;$('#readout').textContent=`01 — ${String(sections.length).padStart(2,'0')}`;renderDots();
$('#prevPage').addEventListener('click',()=>go(current-1));$('#nextPage').addEventListener('click',()=>go(current+1));
$('#soundToggle').addEventListener('click',()=>sound(music.paused));$('#playMain')?.addEventListener('click',()=>sound(music.paused));
// Browsers may block sound on page load. Try once on arrival, then start on the first tap.
window.addEventListener('load',()=>{music.volume=.42;music.play().then(()=>{started=true;$('#soundText').textContent='TUMUTUGTOG';$('#soundToggle').setAttribute('aria-pressed','true');$('#soundToggle').setAttribute('aria-label','I-pause ang kanta natin');$('#equalizer')?.classList.add('playing')}).catch(()=>{$('#soundText').textContent='PINDUTIN PARA MAGSIMULA'})},{once:true});
$('#beginJourney').addEventListener('click',()=>{if(!started)sound(true);go(1)});
$('.brand').addEventListener('click',e=>{e.preventDefault();if(!started)sound(true);go(0);const hint=$('#brandHint');if(hint){hint.textContent='TUGTOG NA, PARA SA’YO ♡';setTimeout(()=>hint.textContent='MUNTING MUNDO NATIN ♡',2600)}});
$('#menuToggle').addEventListener('click',()=>{const open=menu.classList.toggle('open');$('#menuToggle').classList.toggle('is-open',open);$('#menuToggle').setAttribute('aria-expanded',String(open));$('#menuToggle').setAttribute('aria-label',open?'Isara ang mga pahina':'Buksan ang mga pahina')});
$$('.chapter-menu button').forEach(b=>b.addEventListener('click',()=>{const idx=b.dataset.target==='top'?0:sections.findIndex(s=>s.id===b.dataset.target);if(idx>=0)go(idx);$('#menuToggle').classList.remove('is-open');$('#menuToggle').setAttribute('aria-expanded','false');$('#menuToggle').setAttribute('aria-label','Buksan ang mga pahina')}));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!$('#menuToggle').contains(e.target)){menu.classList.remove('open');$('#menuToggle').classList.remove('is-open');$('#menuToggle').setAttribute('aria-expanded','false');$('#menuToggle').setAttribute('aria-label','Buksan ang mga pahina')}});
// Flip cards reveal their message on the reverse side.
$$('.orbit-card').forEach(card=>{const back=card.querySelector('.card-back b');back.textContent=card.dataset.reveal;card.addEventListener('click',()=>{const flip=!card.classList.contains('flipped');card.classList.toggle('flipped',flip);card.setAttribute('aria-expanded',String(flip))})});
const notes={kupapey:'Mt. Kupapey — sana sulit ang bawat hakbang para makita ang sunrise. Itago mo sa memories mo ang tanawing ’yan, love. ♡',fato:'Mt. Fato — mabatong daan, pine trees, at tanawing sulit balikan. Sana na-enjoy mo bawat sandali.',home:'At ito ang lugar na laging may space para sa’yo: dito, sa mga yakap ko. Walang akyatan na kailangan. ♡'};
$$('[data-map]').forEach(b=>b.addEventListener('click',()=>$('#mapResult').textContent=notes[b.dataset.map]));
$$('[data-cloud]').forEach((b,i)=>b.addEventListener('click',()=>{seenClouds.add(i);b.classList.add('found');b.textContent='♥';$('#cloudMessage').textContent=b.dataset.cloud;$('#cloudCount').textContent=`${seenClouds.size} / 3 nahanap`;$('#cloudProgress').style.width=`${seenClouds.size/3*100}%`;if(seenClouds.size===3)$('#cloudMessage').textContent+=' Nahanap mo lahat ng mensahe. Miss na miss kita, Loveeey. ♡'}));
$('#letterSeal')?.addEventListener('click',()=>$('#letterObject')?.classList.add('open'));
$$('[data-star]').forEach((b,i)=>b.addEventListener('click',()=>{seenStars.add(i);b.classList.add('lit');$('#starMessage').textContent=b.dataset.star;$('#starCount').textContent=`${seenStars.size} / 4 kumikislap`;if(seenStars.size===4)$('#starMessage').textContent+=' Nabuo mo na ang constellation. ♡'}));
const lightbox=$('#lightbox');$$('.photo-expand').forEach(b=>b.addEventListener('click',()=>{const img=b.parentElement.querySelector('img');if(!img.src)return;$('#lightboxImage').src=img.src;$('#lightboxImage').alt=img.alt;$('#lightboxCaption').textContent=img.alt;lightbox.classList.add('open')}));
function close(){lightbox.classList.remove('open');$('#lightboxImage').src=''}$('#closeLightbox').addEventListener('click',close);lightbox.addEventListener('click',e=>{if(e.target===lightbox)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();menu.classList.remove('open')}if(e.key==='ArrowRight'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName))go(current+1);if(e.key==='ArrowLeft'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName))go(current-1)});
$('#photoUpload')?.addEventListener('change',e=>{const grid=$('#uploadedGrid');grid.innerHTML='';[...e.target.files].slice(0,12).forEach(f=>{if(f.type.startsWith('image/')){const img=document.createElement('img');img.alt='Alaala ng adventure';img.src=URL.createObjectURL(f);grid.append(img)}})});
const voice=$('#voiceMessage'),voicePlay=$('#voicePlay');
if(voice&&voicePlay){
 const fmt=t=>{if(!Number.isFinite(t))return '0:00';return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')};
 voicePlay.addEventListener('click',()=>{if(voice.paused){music.pause();voice.play().then(()=>{voicePlay.textContent='Ⅱ';$('#voiceState').textContent='TUMUTUGTOG · PARA SA’YO';$('#voiceWave').classList.add('playing')}).catch(()=>{$('#voiceHint').textContent='Ilagay muna ang recording mo bilang Loveeey_Voice_Message.mp3 katabi ng index.html, tapos subukan ulit.'})}else voice.pause()});
 voice.addEventListener('timeupdate',()=>{$('#voiceProgress').style.width=(voice.duration?voice.currentTime/voice.duration*100:0)+'%';$('#voiceTime').textContent=fmt(voice.currentTime)});
 voice.addEventListener('ended',()=>{voicePlay.textContent='▶';$('#voiceState').textContent='TAPOS NA · PAKINGGAN ULIT';$('#voiceWave').classList.remove('playing')});
 voice.addEventListener('pause',()=>{voicePlay.textContent='▶';if(!voice.ended)$('#voiceState').textContent='NA-PAUSE · WALANG MADALIIN';$('#voiceWave').classList.remove('playing')});
 voice.addEventListener('error',()=>{$('#voiceHint').textContent='Wala pa sa ZIP ang voice recording mo. Ilagay ang Loveeey_Voice_Message.mp3 katabi ng index.html.'});
}
$('#songReplay')?.addEventListener('click',()=>{if(voice)voice.pause();sound(true)});
$('#memoryReveal')?.addEventListener('click',()=>{const note=$('#memoryNote');const open=note.hidden;note.hidden=!open;$('#memoryReveal').setAttribute('aria-expanded',String(open));$('#memoryReveal').textContent=open?'KEEP THIS CLOSE, LOVEEY ♡':'THERE\'S ONE MORE THING I WANT YOU TO KEEP ♡'});
let timer=null,done=false;const hug=$('#hugButton');function hold(e){e.preventDefault();if(done)return;hug.textContent='HAWAKAN MO PA…';timer=setTimeout(()=>{done=true;$('#hugResult').textContent='YAKAP NA YAN. Isipin mo na lang na niyayakap kita nang mahigpit, Loveeey. Miss na miss kita. 🥹♡';hug.textContent='MAHIGPIT NA YAKAP PARA SA’YO ♡'},1400)}function release(){clearTimeout(timer);if(!done)hug.textContent='PINDUTIN AT HAWAKAN PARA SA YAKAP'}hug.addEventListener('pointerdown',hold);['pointerup','pointerleave','pointercancel'].forEach(x=>hug.addEventListener(x,release));$('#backToTop')?.addEventListener('click',()=>go(0));

// Small pocket notes: she can open the one she needs in that moment.
const pocketNotes={
 miss:'Kapag miss mo ako, isipin mo na lang na baka nakangiti rin ako sa phone habang ikaw ang iniisip. Sana katabi kita ngayon, pero habang hindi pa, yakap muna ’to mula sa Potato mo. ♡',
 tired:'Love, pahinga ka muna ha? Hindi mo kailangang sabay-sabayin lahat. Proud ako sa’yo, kahit sa mga araw na ang goal mo lang ay matapos ang araw. Sana maayos ko unan mo at mayakap kita nang mahigpit.',
 smile:'Paalala lang: cute ka. Oo, kahit makulit ka. Lalo na nga kapag makulit ka. Sana napangiti kita, kasi isa sa mga paborito kong bagay ang makita kang nakangiti. — Potato ♡'
};
const openedPocketNotes=new Set();
$$('[data-pocket]').forEach(b=>b.addEventListener('click',()=>{
  openedPocketNotes.add(b.dataset.pocket);
  $$('[data-pocket]').forEach(x=>x.classList.toggle('selected',x===b));
  const out=$('#pocketMessage');out.textContent=pocketNotes[b.dataset.pocket]||'';out.classList.remove('note-pop');void out.offsetWidth;out.classList.add('note-pop');
  if(openedPocketNotes.size===3){const unlock=$('#secretUnlock');if(unlock){unlock.disabled=false;$('#secretHint').textContent='Nabasa mo na lahat. May pahabol na akong gustong sabihin sa’yo. ♡';unlock.classList.add('ready')}}
}));
$('#secretUnlock')?.addEventListener('click',()=>{const note=$('#secretMessage');note.hidden=false;$('#secretUnlock').textContent='NA-UNLOCK MO NA ♡';$('#secretUnlock').disabled=true;$('#secretHint').textContent='Para sa’yo lang ang pahabol na ’to.';note.scrollIntoView({behavior:'smooth',block:'center'})});
// A playful kiss button makes a small burst without blocking page navigation.
$('#kissButton')?.addEventListener('click',()=>{
 const host=$('#home');const result=$('#kissResult');result.textContent='Nareceive ko ang kiss mo. Eto, tatlo pang balik ko. Mwah, mwah, mwah! 😘';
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