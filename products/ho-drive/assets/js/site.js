const $=s=>document.querySelector(s);
const all=s=>document.querySelectorAll(s);
const features=[
['M3 3h8v10H3z M15 3h6v6h-6z M3 17h8v4H3z M15 13h6v8h-6z','Dashboard layouts','تخطيط الواجهة','Start with a preset, then rearrange the cards you use most.','اختر قالبًا جاهزًا ثم رتّب البطاقات حسب استخدامك.'],
['M3 18a10 10 0 1 1 18 0H3M12 15l5-6M6 12h1M12 6v1','GPS speed','سرعة GPS','Choose a speed unit and set a speed alert.','اختر وحدة قياس السرعة وحدّد عتبة التنبيه.'],
['M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0','Places & directions','الموقع والاتجاهات','See nearby place names and open saved destinations in a navigation app.','اعرض أسماء الأماكن القريبة وافتح وجهاتك المحفوظة في تطبيق الملاحة.'],
['M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0','Media controls','التحكم في الوسائط','Pause, resume and skip tracks in compatible players.','أوقف التشغيل مؤقتًا أو استأنفه وانتقل بين المقاطع في المشغّلات المتوافقة.'],
['M3 4h18v16H3z M9 4v16M6 8v1m0 3v1m0 3v1','Floating shortcuts','الشريط الجانبي العائم','Reach favorite apps over other screens and choose an app to start automatically.','افتح اختصاراتك فوق التطبيقات الأخرى واختر تطبيقًا لبدء التشغيل تلقائيًا.'],
['M12 3a9 9 0 1 0 9 9A9 9 0 0 1 12 3M18 3v5m-2.5-2.5h5','Day & night','الليل والنهار','Pair themes and colors with separate day and night wallpapers.','نسّق الألوان والثيمات واختر خلفية مختلفة لكل من الليل والنهار.'],
['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l4 2','Time & prayer','الوقت والصلاة','Check the clock, date and prayer times, and enable dhikr reminders.','تابع الساعة والتاريخ ومواقيت الصلاة وفعّل تذكيرات الأذكار.'],
['M3 10a9 9 0 1 1 2 8M3 4v6h6M12 16V8m-3 3 3-3 3 3','Settings backups','النسخ الاحتياطي','Restore a saved layout or export your settings to a file.','استعد تخطيطًا محفوظًا أو صدّر إعداداتك إلى ملف.'],
['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18','Two languages','لغتان للواجهة','Switch the launcher between Arabic and English.','بدّل لغة الواجهة بين العربية والإنجليزية.']
];
const faq=[
['What is HO Drive?','ما هو HO Drive؟','An Android home app for car screens that puts apps, driving information and media on one dashboard.','واجهة رئيسية لشاشات السيارات بنظام أندرويد تجمع تطبيقاتك ومعلومات القيادة والوسائط.'],
['Which screens are supported?','ما الأجهزة المدعومة؟','Android 8 or later is required. Check that your head unit allows installing apps and changing the home app. GPS and other functions depend on the hardware.','يتطلب أندرويد 8 أو أحدث. تأكد من أن الشاشة تسمح بتثبيت التطبيقات وتغيير الواجهة الرئيسية. يعتمد توفر GPS وبعض الوظائف على عتاد الشاشة.'],
['Can I use it offline?','هل يعمل دون إنترنت؟','The dashboard, local shortcuts and GPS speed can work offline with a GPS signal. Weather, guide downloads and some address lookups need internet access.','تعمل الواجهة والاختصارات المحلية دون إنترنت، ويعمل العدّاد عند توفر إشارة GPS. يحتاج الطقس وتنزيل الأدلة وبعض عمليات البحث عن العناوين إلى اتصال.'],
['Why does it ask for location?','لماذا يطلب الموقع؟','To estimate speed and distance, identify nearby places and calculate local prayer times. Approximate access may reduce accuracy.','لتقدير السرعة والمسافة وتحديد الأماكن القريبة وحساب مواقيت الصلاة. قد تقل الدقة عند السماح بالموقع التقريبي فقط.'],
['Why request notification access?','لماذا يطلب الوصول إلى الإشعارات؟','It supports notification counts and controls for compatible media sessions. You can skip it or revoke access in Android settings.','لعرض عدد الإشعارات والتحكم في مشغّلات الوسائط المتوافقة. يمكنك تخطّي الإذن أو إلغاؤه من إعدادات أندرويد.'],
['Can I customize the dashboard?','هل يمكن تخصيص الواجهة؟','In Settings, open Home & layout for cards and presets. Open Appearance & themes for colors and wallpapers.','افتح إعدادات الواجهة والتخطيط لترتيب البطاقات واختيار القوالب، وإعدادات المظهر والثيمات لتغيير الألوان والخلفيات.'],
['How do I set HO Drive as my home app?','كيف أعيّن HO Drive واجهة رئيسية؟','In Android settings, go to Apps, then Default apps, then Home app. Choose HO Drive. Menu names and availability vary by device.','في إعدادات أندرويد، افتح التطبيقات ثم التطبيقات الافتراضية ثم تطبيق الشاشة الرئيسية واختر HO Drive. تختلف المسميات وإتاحة الخيار حسب الجهاز.'],
['How do I restore my settings?','كيف أستعيد إعداداتي؟','Open Settings, then System & updates and select a saved backup to restore. You can also choose Restore backup on the welcome screen.','افتح الإعدادات ثم النظام والتحديثات واختر نسخة محفوظة لاستعادتها. يمكنك أيضًا اختيار استعادة نسخة احتياطية من شاشة الترحيب.'],
['How can I get help?','كيف أتواصل مع الدعم؟','Email hodex.support@gmail.com with your device model, app version and a description of the problem.','راسلنا على hodex.support@gmail.com مع ذكر طراز الشاشة وإصدار التطبيق ووصف المشكلة.']
];
const shots=[
['edge-drive','Drive mode · Analog clock & speedometer','وضع القيادة · ساعة وعداد سرعة بالعقارب'],
['edge-ocean','Ocean Mist theme','الثيم الفيروزي · Ocean Mist'],
['edge-crimson','Crimson Sport theme','الثيم الأحمر · Crimson Sport'],
['edge-navigation','Navigation card, GPS speed & media','بطاقة الملاحة والسرعة والوسائط'],
['set-themes','Theme preview','معاينة الثيمات'],
['set-home','Home & layout','الواجهة والتخطيط'],
['set-presets','Navigation layout','ترتيب بطاقات الملاحة'],
['set-apps','Applications & media','التطبيقات والوسائط'],
['set-compat','Performance & compatibility','الأداء والتوافق'],
['set-islamic','Islamic features','الخصائص الإسلامية']
];
const pair=(a,b)=>'<span data-ar="'+b+'">'+a+'</span>';
$('.features').innerHTML=features.map(([d,a,b,c,e])=>`<article><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg><h3>${pair(a,b)}</h3><p>${pair(c,e)}</p></article>`).join('');
$('#questions').innerHTML=faq.map(([a,b,c,d])=>`<details><summary>${pair(a,b)}</summary><p>${pair(c,d)}</p></details>`).join('');
$('.shots').innerHTML=shots.map(([,a,b])=>`<button><img loading="lazy" width="1280" height="720" alt="">${pair(a,b)}</button>`).join('');
$('#year').textContent=new Date().getFullYear();
const menu=$('#menu'), nav=$('nav'), dialog=$('dialog'), stage=$('#stage');
function showMenu(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>{const open=!nav.classList.contains('open');showMenu(open);if(open)nav.firstElementChild.focus()};
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))showMenu(false)});
const ar=()=>document.documentElement.lang==='ar';
function translate(){
 all('[data-ar]').forEach(el=>{
   el.dataset.en??=el.textContent;
   el.textContent=ar()?el.dataset.ar:el.dataset.en;
 });
 all('.language').forEach(el=>{
   el.innerHTML=ar()?'<b>AR</b> / EN':'AR / <b>EN</b>';
   el.setAttribute('aria-label',ar()?'Switch to English':'التبديل إلى العربية');
 });
 for(const [id,en,arabic] of [['prev','Previous','السابقة'],['next','Next','التالية'],['zoom','Zoom','تكبير'],['close','Close','إغلاق']]){
   $('#'+id).setAttribute('aria-label',ar()?arabic:en);
 }
 $('.display').alt=ar()?'ساعة وعداد سرعة بالعقارب في وضع القيادة على شاشة السيارة':'HO Drive analog clock and speedometer on a car screen';
}
all('.language').forEach(el=>el.onclick=()=>{
 setLocale(ar()?'en':'ar');translate();localizeAlbum();
 try{localStorage.setItem('hodex-language',document.documentElement.lang)}catch{}
});
const strip=$('.shots'), preview=$('#enlarge'), mainImage=$('#enlarge img');
const thumbnails=Array.from(strip.querySelectorAll('button'));
let index=0;
function shotURL(file){
 const suffix=ar()&&file.startsWith('set-')?'-ar':'';
 return 'assets/images/'+file+suffix+'.webp';
}
function localizeAlbum(){
 thumbnails.forEach((button,i)=>button.querySelector('img').src=shotURL(shots[i][0]));
 $('#back-shot').setAttribute('aria-label',ar()?'الصورة السابقة':'Previous screenshot');
 $('#forward-shot').setAttribute('aria-label',ar()?'الصورة التالية':'Next screenshot');
 display(index);
}
function zoom(active){
 stage.classList.toggle('large',active);
 $('#zoom').textContent=active?'−':'＋';
 $('#zoom').setAttribute('aria-pressed',active);
 stage.scrollLeft=0;stage.scrollTop=0;
}
function display(n){
 index=(n+shots.length)%shots.length;
 const shot=shots[index], title=shot[ar()?2:1], count=(index+1)+' / '+shots.length;
 mainImage.src=shotURL(shot[0]);
 mainImage.alt=title;
 preview.setAttribute('aria-label',(ar()?'تكبير صورة ':'Enlarge ')+title);
 $('#position').textContent=count;
 $('#shot-title').textContent=title;
 thumbnails.forEach((button,i)=>button.setAttribute('aria-current',i===index?'true':'false'));
 const thumb=thumbnails[index], box=thumb.getBoundingClientRect(), rail=strip.getBoundingClientRect();
 // Scroll only the thumbnails, keeping the large preview stationary.
 if(strip.scrollWidth>strip.clientWidth){
   strip.scrollLeft+=box.left+box.width/2-rail.left-rail.width/2;
 }else if(box.top<rail.top||box.bottom>rail.bottom){
   strip.scrollTop+=box.top-rail.top-5;
 }
 if(dialog.open){
   zoom(false);
   $('#caption').textContent=title+' · '+count;
   $('#stage img').src=mainImage.src;
   $('#stage img').alt=title;
 }
}
thumbnails.forEach((b,i)=>b.onclick=()=>display(i));
preview.onclick=()=>{dialog.showModal();display(index);$('#close').focus()};
$('#close').onclick=()=>dialog.close();
$('#back-shot').onclick=$('#prev').onclick=()=>display(index-1);
$('#forward-shot').onclick=$('#next').onclick=()=>display(index+1);
$('#zoom').onclick=stage.onclick=()=>zoom(!stage.classList.contains('large'));
document.addEventListener('keydown',e=>{
 const inStrip=strip.contains(e.target);
 if((dialog.open||e.target.closest('.album'))&&['ArrowLeft','ArrowRight','Home','End',...(inStrip?['ArrowUp','ArrowDown']:[])].includes(e.key)){
   e.preventDefault();
   const forward=e.key==='ArrowDown'||(e.key!=='ArrowUp'&&(e.key==='ArrowRight')!==ar());
   display(e.key==='Home'?0:e.key==='End'?shots.length-1:index+(forward?1:-1));
   if(inStrip)thumbnails[index].focus({preventScroll:true});
 }else if(e.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}
});
for(const area of [stage,preview]){
 let start;
 area.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 area.ontouchend=e=>{
   if(!start||area.classList.contains('large'))return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){
     if(e.cancelable)e.preventDefault();
     display(index+((dx<0)!==ar()?1:-1));
   }
   start=null;
 };
}
translate();
localizeAlbum();
const motion=$('#motion'), [intro,loop]=all('video');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let active=intro,visible=false,enabled=true;
motion.hidden=false;
function sync(){
 const fixed=reduced.matches||navigator.connection?.saveData||navigator.hardwareConcurrency<=2;
 motion.disabled=!!fixed;
 motion.setAttribute('aria-pressed',enabled&&!fixed);
 if(fixed||!enabled||!visible||document.hidden){
   active.pause();
   if(fixed||!enabled)active.style.opacity=0;
   return;
 }
 active.play().then(()=>{if(!active.paused)active.style.opacity=1}).catch(()=>{
   if(visible&&!document.hidden&&enabled){motion.disabled=true;active.style.opacity=0}
 });
}
intro.onended=()=>{intro.style.opacity=0;active=loop;sync()};
motion.onclick=()=>{enabled=!enabled;sync()};
reduced.onchange=sync;
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(motion);
const links=Array.from(nav.querySelectorAll('a'));
function highlight(){
 const current=innerHeight+scrollY>=document.body.scrollHeight-2?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<=100)
 .sort((a,b)=>$(b.hash).offsetTop-$(a.hash).offsetTop)[0];
 for(const link of links)link.classList.toggle('current',link===current);
}
highlight();
window.addEventListener('scroll',highlight,{passive:true});
