/* Vico — الأساسيات المشتركة بين صفحات العميل والتاجر والإدارة */
var SB_URL='https://vyuzjijsnjzmvozpmize.supabase.co',SB_KEY='sb_publishable_3X59VV-zVttcIcFRnMvEBA_oBoHAxZ4',ADMIN_EMAIL='ulumalhay@gmail.com';
var H=36e5,D=864e5,ALL='كل الرياض';
var CATS=['سوبرماركت','بقالات','كوفي','شاهي','مطاعم','مخابز وحلويات','عصائر وآيسكريم','خضار وفواكه','ملحمة ودواجن','محمصة ومكسرات','تمور','مياه','مغسلة ملابس','حلاق','مشغل نسائي','خياط','مغسلة سيارات','صيانة جوالات','صيدلية','عطور وبخور','مكتبة وقرطاسية','ورد وهدايا','أدوات منزلية','مستلزمات حيوانات','أجهزة كهربائية','محطة وقود','قطع غيار وصيانة سيارات','بصريات','تأجير'];
var HOODS=['أحد','أم الحمام','أم سليم','اشبيلية','الأندلس','الإسكان','الازدهار','البديعة','البرية','البطحاء','البيان','التضامن','التعاون','الجرادية','الجزيرة','الجنادرية','الحائر','الحزم','الحمراء','الخالدية','الخزامى','الخليج','الخير','الدار البيضاء','الدريهمية','الدفاع','الدوبية','الديرة','الرائد','الراية','الربوة','الربيع','الرحمانية','الرفاع','الرفيعة','الرمال','الرماية','الروابي','الروضة','الريان','الزاهر','الزهراء','الزهرة','السحاب','السعادة','السفارات','السلام','السلي','السليمانية','السويدي','السويدي الغربي','الشرق','الشفا','الشميسي','الصالحية','الصحافة','الصفا','الصناعية','الضباط','العارض','العريجاء','العريجاء الغربية','العزيزية','العقيق','العليا','العمل','العوالي','العود','الغدير','الفاخرية','الفاروق','الفلاح','الفواز','الفوطة','الفيحاء','الفيصلية','القادسية','القدس','القيروان','المؤتمرات','المحمدية','المربع','المرسلات','المرقب','المروة','المروج','المشاعل','المصانع','المصيف','المعذر','المعيزيلة','المغرزات','الملز','الملقا','الملك سلمان','الملك عبدالعزيز','الملك عبدالله','الملك فهد','الملك فيصل','المناخ','المنار','المنصورة','المنصورية','المهدية','المونسية','الناصرية','النخيل','الندوة','الندى','النرجس','النزهة','النسيم الشرقي','النسيم الغربي','النظيم','النفل','النموذجية','النهضة','النور','الهدا','الواحة','الوادي','الورود','الوزارات','الوسام','الوشام','الياسمين','اليرموك','اليمامة','بدر','بنبان','ثليم','جبرة','جرير','حطين','خشم العان','ديراب','سكيرينة','سلطانة','شبرا','صلاح الدين','ضاحية نمار','طويق','طيبة','ظهرة البديعة','ظهرة لبن','ظهرة نمار','عتيقة','عرقة','عكاظ','عليشة','غبيرة','غرناطة','قرطبة','لبن','معكال','منفوحة','منفوحة الجديدة','نمار','هيت'];
var EMO={};
var PAL=['#CDEFE0','#FFE9A8','#F3D9C6','#FFD6C7','#F8E3B9','#D8F2BC','#FFD0D0','#D6E4FF','#E7DCFB','#D3F1F4','#FBE0EF','#E9EED2'];
var SUBS={'سوبرماركت':['ألبان وأجبان','مواد غذائية','معلبات','مشروبات','سناكات','منظفات ومناديل'],'بقالات':['ألبان وأجبان','مخبوزات','مشروبات','سناكات','منظفات ومناديل'],
 'كوفي':['قهوة حارة','قهوة باردة','حلا ومخبوزات'],'شاهي':['شاهي','مشروبات أخرى','مأكولات'],'مخابز وحلويات':['خبز','معجنات','حلويات'],'خضار وفواكه':['خضار','فواكه'],
 'ملحمة ودواجن':['لحوم','دواجن'],'أجهزة كهربائية':['أجهزة المطبخ','أجهزة منزلية','جوالات وإكسسوارات'],'مطاعم':['وجبات','مقبلات','مشروبات'],'صيدلية':['أدوية بدون وصفة','عناية شخصية','أطفال']};

function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ar(n){return String(n)}
function num(v){var n=parseFloat(String(v==null?'':v).replace(/[٠-٩]/g,function(d){return'٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[^\d.]/g,''));return isNaN(n)?null:n}
function money(v){var n=typeof v==='number'?v:(/^[\d.\s٠-٩]+(ر\.?س|ريال)?$/.test(String(v||'').trim())?num(v):null);return n!=null?ar(+n.toFixed(2))+' ر.س':(v||'')}

/* أيقونات الأقسام (خط ملوّن حسب القطاع) */
var LI={
cart:'<path d="M3 4h2.2l2.3 10.5h10.3L20 7.5H6.4"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',
store:'<path d="M4 10v10h16V10"/><path d="M3 10l1.6-5.5h14.8L21 10a2.7 2.7 0 0 1-5.4 0 2.7 2.7 0 0 1-5.4 0A2.7 2.7 0 0 1 4.8 10"/><path d="M9.5 20v-5h5v5"/>',
veg:'<path d="M12 21c-4.5 0-7-3.4-7-7.3C5 10 7.3 8 9.6 8c1 0 1.7.4 2.4.4S13.4 8 14.4 8C16.7 8 19 10 19 13.7 19 17.6 16.5 21 12 21z"/><path d="M12 8.4c0-2.4 1-4.2 3-5.4"/><path d="M12.5 6c1.8-1.6 4-1.6 5-1-1 1.6-3 2.3-5 1z"/>',
meat:'<path d="M4.5 10.5C6 6 11 3.8 15.5 5.2s5.6 6.5 3.4 9.8-7.6 5-11.4 4-4.5-5-3-8.5z"/><circle cx="14.5" cy="11" r="2.2"/><path d="M7.5 12.5c1.5-2 3.6-3 6-3.2"/>',
nuts:'<path d="M3.5 12.5h17c0 4.4-3.8 7.5-8.5 7.5s-8.5-3.1-8.5-7.5z"/><path d="M7 12.5c-.5-2 1-3.8 2.8-3.6M11 12.5c-.3-2.6 1.3-4.6 3.4-4.4M15.5 12.5c0-1.8 1.2-3 2.6-2.8"/>',
dates:'<path d="M12 21.5V11"/><path d="M12 11C11 8 8 6.5 4.5 7c2.6 1 4.4 2.4 5.6 4.3M12 11c1-3 4-4.5 7.5-4-2.6 1-4.4 2.4-5.6 4.3M12 11c-1.8-2.2-2-5-.6-8 .9 2.8 1.2 5.4.6 8"/><circle cx="9.5" cy="14" r="1.3"/><circle cx="14.5" cy="14" r="1.3"/><circle cx="12" cy="16.3" r="1.3"/><path d="M8.5 21.5h7"/>',
water:'<path d="M10 2.5h4M10.5 2.5v2.3c-2 .9-3.5 2.7-3.5 5V19a2.5 2.5 0 0 0 2.5 2.5h5A2.5 2.5 0 0 0 17 19V9.8c0-2.3-1.5-4.1-3.5-5V2.5"/><path d="M7 12.5h10M7 16.5h10"/>',
bread:'<path d="M5 11a4 4 0 0 1 1-7.5c2-.6 4.2-.5 6 .2 1.8-.7 4-.8 6-.2a4 4 0 0 1 1 7.5V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19z"/><path d="M9.5 9.5l-1.5 2.5M13 9.5l-1.5 2.5M16.5 9.5L15 12"/>',
cup:'<path d="M4.5 9h12v5.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 10.5h1.3a2.6 2.6 0 0 1 0 5.2h-1.6"/><path d="M8.5 3.5c-.8 1 .8 2-.1 3M12 3.5c-.8 1 .8 2-.1 3"/>',
tea:'<path d="M7.5 4.5h9c-1 2.5-2.2 3.6-2.2 5.6 0 2.4 1.7 3.7 1.7 6 0 2.2-1.8 3.4-4 3.4s-4-1.2-4-3.4c0-2.3 1.7-3.6 1.7-6 0-2-1.2-3.1-2.2-5.6z"/><path d="M5 21h14M9.5 10.5h5"/>',
food:'<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M3.5 14h17"/><path d="M4 17h16a2.5 2.5 0 0 1-2.5 3h-11A2.5 2.5 0 0 1 4 17z"/>',
ice:'<path d="M8 12.5l4 9 4-9"/><path d="M7 12.5a5 5 0 1 1 10 0z"/><path d="M12 4.5V3"/>',
pill:'<rect x="3.2" y="8.3" width="17.6" height="7.4" rx="3.7" transform="rotate(-45 12 12)"/><path d="M9.4 9.4l5.2 5.2"/>',
perfume:'<rect x="5.5" y="9" width="13" height="12" rx="3"/><path d="M10 9V6.5h4V9M9.5 4h5"/><path d="M9 14h6"/>',
barber:'<circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M8.3 15.7L17 4M15.7 15.7L7 4"/>',
salon:'<rect x="5" y="12" width="6" height="9" rx="1.2"/><path d="M6 12V6.5c0-1.6 1.4-2.8 3-3v8.5M15 11h5v8.5a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 15 19.5zM16 11V7h3v4"/>',
glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14c0-1.2.9-2 2-2s2 .8 2 2M3 14L2 8M21 14l1-6"/>',
mobile:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 5.5h3M11 18.5h2"/>',
plug:'<path d="M9 3v4.5M15 3v4.5"/><path d="M6.5 7.5h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 16.5V21"/>',
car:'<path d="M5 16.5V12l1.8-4.6A2 2 0 0 1 8.7 6h6.6a2 2 0 0 1 1.9 1.4L19 12v4.5"/><path d="M3.5 12h17v4.5h-17z"/><path d="M6 16.5v2M18 16.5v2"/><path d="M7 3.5l.5-1M12 3V2M17 3.5l-.5-1"/>',
fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M6.5 7h6v4h-6z"/><path d="M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
parts:'<path d="M14.7 3.4a5 5 0 0 0-6 6.6L3.4 15.3a2 2 0 0 0 2.8 2.8l5.3-5.3a5 5 0 0 0 6.6-6l-3 3-2.7-.4-.4-2.7z"/><path d="M15 15.5l4.5 4.5M17.2 13.3l4 4"/>',
shirt:'<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><circle cx="12" cy="13" r="4.5"/><path d="M7 6h.01M10 6h4"/>',
tailor:'<path d="M6 4h9M6 20h9M7.5 4v16M13.5 4v16"/><path d="M7.5 8.5l6 2M7.5 12.5l6 2"/><path d="M19 3l-1 18"/>',
books:'<path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1V19c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5V20"/>',
rent:'<circle cx="8" cy="8" r="4.5"/><path d="M11.2 11.2L20 20M16 16l2-2M18.5 18.5l1.5-1.5"/>',
home:'<path d="M4 10h16v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/><path d="M2 11.5h2M20 11.5h2M5 10a7 3 0 0 1 14 0M11 6h2"/>',
gift:'<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5"/><path d="M12 8C10 4 6.5 4 6.5 6S10 8 12 8zM12 8c2-4 5.5-4 5.5-2S14 8 12 8z"/>',
pets:'<ellipse cx="12" cy="16" rx="4.2" ry="3.6"/><circle cx="6" cy="11" r="1.8"/><circle cx="9.5" cy="7" r="1.8"/><circle cx="14.5" cy="7" r="1.8"/><circle cx="18" cy="11" r="1.8"/>'};
var CAT_ART={'سوبرماركت':['cart',0],'بقالات':['store',0],'خضار وفواكه':['veg',0],'ملحمة ودواجن':['meat',0],'محمصة ومكسرات':['nuts',0],'تمور':['dates',0],'مياه':['water',0],'مخابز وحلويات':['bread',0],
 'كوفي':['cup',1],'شاهي':['tea',1],'مطاعم':['food',1],'عصائر وآيسكريم':['ice',1],
 'صيدلية':['pill',2],'عطور وبخور':['perfume',2],'حلاق':['barber',2],'مشغل نسائي':['salon',2],'بصريات':['glasses',2],
 'صيانة جوالات':['mobile',3],'أجهزة كهربائية':['plug',3],
 'مغسلة سيارات':['car',4],'محطة وقود':['fuel',4],'قطع غيار وصيانة سيارات':['parts',4],
 'مغسلة ملابس':['shirt',5],'خياط':['tailor',5],'مكتبة وقرطاسية':['books',5],'تأجير':['rent',5],
 'أدوات منزلية':['home',6],'ورد وهدايا':['gift',6],'مستلزمات حيوانات':['pets',6]};
var SEC_COL=[['#F2F2F2','#141414'],['#F2F2F2','#141414'],['#F2F2F2','#141414'],['#F2F2F2','#141414'],['#F2F2F2','#141414'],['#F2F2F2','#141414'],['#F2F2F2','#141414']];
var SEC_ICON=['cart','cup','pill','mobile','car','shirt','gift'];
function catSvg(t,size){var a=CAT_ART[t]||['store',6],c=SEC_COL[a[1]];return '<svg viewBox="0 0 24 24" width="'+(size||30)+'" height="'+(size||30)+'" fill="none" stroke="'+c[1]+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+LI[a[0]]+'</svg>'}
function catBg(t){var a=CAT_ART[t]||['store',6];return SEC_COL[a[1]][0]}
function secSvg(i,size){var c=SEC_COL[i];return '<svg viewBox="0 0 24 24" width="'+(size||22)+'" height="'+(size||22)+'" fill="none" stroke="'+c[1]+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+LI[SEC_ICON[i]]+'</svg>'}

/* أيقونات الواجهة (بدل الإيموجي) */
var UIC={user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
 pin:'<path d="M12 21.5s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9.5" r="2.5"/>',bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 phone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 5.5h3M11 18.5h2"/>',store:'<path d="M4 10v10h16V10"/><path d="M3 10l1.6-5.5h14.8L21 10a2.7 2.7 0 0 1-5.4 0 2.7 2.7 0 0 1-5.4 0A2.7 2.7 0 0 1 4.8 10"/><path d="M9.5 20v-5h5v5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 9.5h3.8a1.8 1.8 0 0 1 0 3.5h-2.6a1.8 1.8 0 0 0 0 3.5H14.5"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'};
function uic(n,size,color){return '<svg viewBox="0 0 24 24" width="'+(size||20)+'" height="'+(size||20)+'" fill="none" stroke="'+(color||'currentColor')+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(UIC[n]||'')+'</svg>'}
function catColor(t){var i=CATS.indexOf(t);if(i<0){i=0;for(var k=0;k<String(t||'').length;k++)i=(i*31+t.charCodeAt(k))%997}return PAL[i%PAL.length]}
function emo(t){return EMO[t]||''}
var SECTORS=[['تموينات','',['سوبرماركت','بقالات','خضار وفواكه','ملحمة ودواجن','محمصة ومكسرات','تمور','مياه','مخابز وحلويات']],['مطاعم','',['مطاعم']],['كافيهات','',['كوفي','شاهي','عصائر وآيسكريم']],['صحة وجمال','',['صيدلية','عطور وبخور','حلاق','مشغل نسائي','بصريات']],['تقنية وأجهزة','',['صيانة جوالات','أجهزة كهربائية']],['سيارات ووقود','',['مغسلة سيارات','محطة وقود','قطع غيار وصيانة سيارات']],['خدمات','',['مغسلة ملابس','خياط','مكتبة وقرطاسية','تأجير']],['بيت وهدايا','',['أدوات منزلية','ورد وهدايا','مستلزمات حيوانات']]];
function sectorOf(t){for(var i=0;i<SECTORS.length;i++)if(SECTORS[i][2].indexOf(t)>-1)return SECTORS[i][0];return 'بيت وهدايا'}
function fmtD(d){if(!d)return'';d=new Date(d);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function hhmm(d){d=d?new Date(d):new Date();var h=d.getHours(),m=d.getMinutes();return(h%12||12)+':'+(m<10?'0':'')+m+(h<12?' ص':' م')}
function when(d){d=new Date(d);var t=new Date();if(fmtD(d)===fmtD(t))return hhmm(d);var y=new Date(t-D);if(fmtD(d)===fmtD(y))return'أمس '+hhmm(d);return fmtD(d)+' '+hhmm(d)}
function toast(t){Array.prototype.forEach.call(document.querySelectorAll('.toast'),function(k){k.remove()});var x=el('div','toast',t);x.setAttribute('role','status');document.body.appendChild(x);setTimeout(function(){x.remove()},2200)}
function errMsg(e){if(!e)return'صار خطأ، جرّب مرة ثانية';if(typeof e==='string')return e;var m=e.message||e.msg||e.error_description||'';
  if(/Invalid login/i.test(m))return'الإيميل أو كلمة المرور غلط';if(/already registered|already exists/i.test(m))return'هالإيميل مسجل من قبل، سجّل دخول';
  if(/Email not confirmed/i.test(m))return'أكّد إيميلك أول من الرسالة اللي وصلتك';if(/Password should|weak|pwned/i.test(m))return'كلمة المرور ضعيفة: 8 أحرف أو أكثر، فيها حروف وأرقام';
  if(/invalid format|validate email/i.test(m))return'الإيميل مكتوب غلط';if(/row-level security|permission denied/i.test(m))return'ما عندك صلاحية لهالعملية';
  if(/Failed to fetch|NetworkError|network/i.test(m))return'ما فيه اتصال بالإنترنت';if(/rate limit/i.test(m))return'محاولات كثيرة، انتظر شوي وجرّب';return /[\u0600-\u06FF]/.test(m)?m:'صار خطأ، جرّب مرة ثانية'}

/* ---------- الطبقات ---------- */
function sheet(build,onClose){
  var vl=el('div','veil');vl.onclick=function(e){if(e.target===vl)close()};
  var sh=el('div','sheet');sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');build(sh,close);vl.appendChild(sh);$('layer').replaceChildren(vl);document.body.style.overflow='hidden';sh.scrollTop=0;
  function close(){$('layer').replaceChildren();document.body.style.overflow='';if(onClose){var f=onClose;onClose=null;f()}}
  return close;
}
function xBtn(close){var x=el('button','xbtn','×');x.type='button';x.setAttribute('aria-label','إغلاق');x.onclick=close;return x}
function sheetHead(w,title,close){var r=el('div','bar1');r.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:8px';r.appendChild(el('h3','',title));r.appendChild(xBtn(close));w.appendChild(r)}
function openDoc(title,html){sheet(function(sh,close){var w=el('div','hsheet pad');sheetHead(w,title,close);var d=el('div','terms');d.innerHTML=html;w.appendChild(d);sh.appendChild(w)})}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('layer')){$('layer').replaceChildren();document.body.style.overflow=''}});

/* ---------- صورة أو رمز ---------- */
function pic(cls,img,em){var e=el('span',cls);function fill(){if(em&&CAT_ART[em]){e.classList.add('catic');e.innerHTML=catSvg(em,/^(oim|sbig|bem|sem)/.test(cls)?'46%':'60%');e.style.background=catBg(em)}else e.textContent=em||''}if(img){e.classList.add('hasimg');var i=el('img');i.src=img;i.alt='';i.loading='lazy';i.decoding='async';i.onerror=function(){i.remove();e.classList.remove('hasimg');fill()};e.appendChild(i)}else fill();return e}


/* ---------- الأمان: كلمة المرور ومحاولات الدخول ---------- */
function pwCheck(p){p=String(p||'');if(p.length<8)return'كلمة المرور لازم 8 أحرف أو أكثر';if(!/[0-9]/.test(p)||!/[A-Za-z؀-ۿ]/.test(p))return'كلمة المرور لازم فيها حروف وأرقام';if(/^(.)\1+$/.test(p)||/^(12345678|password|qwerty)/i.test(p))return'كلمة المرور سهلة، اختر وحدة أقوى';return''}
function lfGet(){try{return JSON.parse(localStorage.getItem('vicoLF')||'{}')}catch(e){return{}}}
function lfSet(o){try{localStorage.setItem('vicoLF',JSON.stringify(o))}catch(e){}}
function lfWait(){var o=lfGet();var w=Math.ceil(((o.until||0)-Date.now())/1000);return w>0?w:0}
function lfFail(){var o=lfGet();o.n=(o.n||0)+1;if(o.n>=5)o.until=Date.now()+Math.min(15*60,60*(o.n-4))*1000;lfSet(o)}
function lfOk(){lfSet({})}

/* ---------- الاتصال بـ Supabase ---------- */
var S=null;
function loadS(key){try{S=JSON.parse(localStorage.getItem(key)||'null')}catch(e){S=null}return S}
function saveS(key){try{S?localStorage.setItem(key,JSON.stringify(S)):localStorage.removeItem(key)}catch(e){}}
var SKEY='ulumS';
async function refresh(){if(!S||!S.r)return false;try{var r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:S.r})});
  var j=await r.json();if(!r.ok||!j.access_token)return false;S.t=j.access_token;S.r=j.refresh_token||S.r;S.exp=Date.now()+(j.expires_in||3600)*1000;saveS(SKEY);return true}catch(e){return false}}
async function api(path,o){o=o||{};
  if(S&&S.exp&&Date.now()>S.exp-60000)await refresh();
  var h={apikey:SB_KEY,Authorization:'Bearer '+(S&&S.t?S.t:SB_KEY)};
  if(o.json!==undefined){h['Content-Type']='application/json';o.body=JSON.stringify(o.json)}
  if(o.prefer)h.Prefer=o.prefer;
  var r;try{r=await fetch(SB_URL+path,{method:o.method||'GET',headers:h,body:o.body})}catch(e){throw{message:'Failed to fetch'}}
  if(r.status===401&&S&&!o.retried){if(await refresh()){o.retried=true;return api(path,o)}if(typeof onAuthLost==='function')onAuthLost();throw{message:'انتهت الجلسة، سجّل دخول مرة ثانية'}}
  var txt=await r.text(),j=null;try{j=txt?JSON.parse(txt):null}catch(e){j=txt}
  if(!r.ok)throw(j&&typeof j==='object'?j:{message:String(j||r.status)});
  return j}
function rpc(fn,args){return api('/rest/v1/rpc/'+fn,{method:'POST',json:args||{}})}
async function login(email,pw){var lw=lfWait();if(lw)throw{message:'محاولات دخول كثيرة، انتظر '+lw+' ثانية وجرّب'};var r=await fetch(SB_URL+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({email:email,password:pw})});
  var j=await r.json().catch(function(){return{}});if(!r.ok||!j.access_token){if(r.status===400||r.status===401)lfFail();throw j}lfOk();
  S={t:j.access_token,r:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,id:j.user.id,email:(j.user.email||'').toLowerCase()};saveS(SKEY);return S}
async function signup(email,pw,meta){var pe=pwCheck(pw);if(pe)throw{message:pe};var r=await fetch(SB_URL+'/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname.replace(/[^/]*$/,'')+'merchant.html'),{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({email:email,password:pw,data:meta||{}})});
  var j=await r.json().catch(function(){return{}});if(!r.ok)throw j;
  if(j.access_token){S={t:j.access_token,r:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,id:j.user.id,email:(j.user.email||'').toLowerCase()};saveS(SKEY);return{session:true}}
  return{session:false}}
async function recover(email){var r=await fetch(SB_URL+'/auth/v1/recover?redirect_to='+encodeURIComponent(location.origin+location.pathname.replace(/[^/]*$/,'')+'merchant.html'),{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({email:email})});if(!r.ok)throw await r.json().catch(function(){return{}})}

/* ---------- الدخول برقم الجوال (رمز SMS) ---------- */
function phoneIntl(d){d=String(d||'').replace(/\D/g,'');if(/^05\d{8}$/.test(d))d=d.slice(1);return /^5\d{8}$/.test(d)?'+966'+d:''}
async function otpSend(phone){var r=await fetch(SB_URL+'/auth/v1/otp',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({phone:phone,create_user:true,channel:'sms'})});
  if(!r.ok)throw await r.json().catch(function(){return{}})}
async function otpVerify(phone,token){var lw=lfWait();if(lw)throw{message:'محاولات كثيرة، انتظر '+lw+' ثانية'};
  var r=await fetch(SB_URL+'/auth/v1/verify',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({type:'sms',phone:phone,token:token})});
  var j=await r.json().catch(function(){return{}});if(!r.ok||!j.access_token){lfFail();throw{message:'الرمز غلط أو انتهى'}}lfOk();
  S={t:j.access_token,r:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000,id:j.user.id,email:(j.user.email||'').toLowerCase(),phone:j.user.phone||phone};saveS(SKEY);return S}
function logoutS(){S=null;saveS(SKEY)}
/* رابط تأكيد الإيميل أو تغيير كلمة المرور يرجع بالجلسة في الرابط */
function hashSession(){var h=location.hash.replace(/^#/,'');if(h.indexOf('access_token=')<0)return null;var q={};h.split('&').forEach(function(kv){var i=kv.indexOf('=');q[decodeURIComponent(kv.slice(0,i))]=decodeURIComponent(kv.slice(i+1).replace(/\+/g,' '))});
  try{var p=JSON.parse(decodeURIComponent(escape(atob(q.access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));S={t:q.access_token,r:q.refresh_token,exp:Date.now()+(+q.expires_in||3600)*1000,id:p.sub,email:(p.email||'').toLowerCase()};saveS(SKEY)}catch(e){return null}
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}return q.type||'login'}
async function setPassword(pw){var pe=pwCheck(pw);if(pe)throw{message:pe};return api('/auth/v1/user',{method:'PUT',json:{password:pw}})}

/* ضغط الصورة وتحويل الخلفية الشفافة لأبيض */
function shrink(file,max){max=max||1200;return new Promise(function(res,rej){var img=new Image(),u=URL.createObjectURL(file);
  img.onload=function(){var k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(img.width*k));c.height=Math.max(1,Math.round(img.height*k));
    var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
    c.toBlob(function(b){b?res(b):rej('blob')},'image/jpeg',.85)};
  img.onerror=function(){URL.revokeObjectURL(u);rej('img')};img.src=u})}
async function upload(bucket,file,max){if(!file||!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type||''))throw{message:'الملف لازم يكون صورة (JPG أو PNG أو WEBP)'};if(file.size>10*1024*1024)throw{message:'الصورة كبيرة، أقصى حجم 10 ميقا'};var blob=await shrink(file,max);if(blob.size>2*1024*1024)blob=await shrink(file,1000);return window.__mockUpload(bucket,blob)}
/* فحص صورة المنتج: الجودة + الخلفية البيضاء */
function checkImg(file,cb){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){
  if(im.naturalWidth<600||im.naturalHeight<600){URL.revokeObjectURL(u);return cb({ok:false,msg:'✗ الصورة جودتها قليلة ('+im.naturalWidth+'×'+im.naturalHeight+'). لازم 600×600 أو أكثر.'})}
  var c=document.createElement('canvas'),n=100;c.width=c.height=n;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);x.drawImage(im,0,0,n,n);var d=x.getImageData(0,0,n,n).data,white=0,tot=0;
  for(var i=0;i<n;i++)[[i,0],[i,n-1],[0,i],[n-1,i],[i,2],[i,n-3],[2,i],[n-3,i]].forEach(function(p){var k=(p[1]*n+p[0])*4;tot++;if(d[k]>225&&d[k+1]>225&&d[k+2]>225)white++});
  URL.revokeObjectURL(u);if(white/tot<0.8)return cb({ok:false,msg:'✗ الخلفية مو بيضاء. صوّر المنتج على خلفية بيضاء.'});
  cb({ok:true,msg:'✓ الصورة مطابقة للشروط',url:URL.createObjectURL(file)})};im.onerror=function(){URL.revokeObjectURL(u);cb({ok:false,msg:'✗ ما قدرنا نقرأ الصورة'})};im.src=u}

/* ---------- تحديد الحي من الموقع ---------- */
function hNorm(x){return String(x||'').replace(/^حي\s+/,'').replace(/^ال/,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim()}
function matchHood(names,list){var c=names.filter(Boolean).map(hNorm);
  for(var i=0;i<c.length;i++)for(var j=0;j<list.length;j++)if(hNorm(list[j])===c[i])return list[j];
  for(i=0;i<c.length;i++)for(j=0;j<list.length;j++){var h=hNorm(list[j]);if(h.length>3&&(c[i].indexOf(h)>-1||h.indexOf(c[i])>-1))return list[j]}return null}

/* مناطق ومدن المملكة */
var REGIONS=[['الرياض',['الرياض','الخرج','الدرعية','المجمعة','الزلفي','الدوادمي','شقراء','عفيف','القويعية','وادي الدواسر','الأفلاج','حوطة بني تميم','السليل','ضرما','المزاحمية','رماح','ثادق','حريملاء','الغاط','مرات']],
 ['مكة المكرمة',['مكة المكرمة','جدة','الطائف','رابغ','الليث','القنفذة','الجموم','خليص','الكامل','تربة','رنية','الخرمة','أضم','العرضيات','ميسان','الموية','بحرة']],
 ['المدينة المنورة',['المدينة المنورة','ينبع','العلا','بدر','المهد','خيبر','الحناكية','العيص','وادي الفرع']],
 ['القصيم',['بريدة','عنيزة','الرس','البكيرية','المذنب','البدائع','الأسياح','النبهانية','عيون الجواء','رياض الخبراء','الشماسية','عقلة الصقور','ضرية']],
 ['المنطقة الشرقية',['الدمام','الخبر','الظهران','الأحساء','الهفوف','المبرز','الجبيل','القطيف','حفر الباطن','الخفجي','رأس تنورة','بقيق','النعيرية','قرية العليا','العديد','سيهات','صفوى']],
 ['عسير',['أبها','خميس مشيط','محايل عسير','بيشة','النماص','أحد رفيدة','سراة عبيدة','رجال ألمع','ظهران الجنوب','تثليث','المجاردة','بلقرن','تنومة','البرك']],
 ['تبوك',['تبوك','الوجه','ضباء','تيماء','أملج','حقل','البدع']],
 ['حائل',['حائل','بقعاء','الغزالة','الشنان','الحائط','السليمي','موقق']],
 ['الحدود الشمالية',['عرعر','رفحاء','طريف','العويقيلة']],
 ['جازان',['جازان','صبيا','أبو عريش','صامطة','بيش','الدرب','العارضة','أحد المسارحة','فرسان','الداير','ضمد','العيدابي','الريث','الطوال','هروب','فيفاء','الحرث']],
 ['نجران',['نجران','شرورة','حبونا','بدر الجنوب','يدمة','ثار','خباش']],
 ['الباحة',['الباحة','بلجرشي','المندق','المخواة','قلوة','العقيق','القرى','بني حسن']],
 ['الجوف',['سكاكا','القريات','دومة الجندل','طبرجل']]];
var CITIES=[].concat.apply([],REGIONS.map(function(r){return r[1]}));
function cityRegion(c){for(var i=0;i<REGIONS.length;i++)if(REGIONS[i][1].indexOf(c)>-1)return REGIONS[i][0];return ''}
function normA(s){return String(s||'').replace(/[إأآا]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/^ال/,'').replace(/\s+/g,' ').trim()}
function matchCity(names){for(var k=0;k<names.length;k++){var n=normA(String(names[k]||'').replace(/^(مدينة|محافظة|منطقة)\s+/,''));if(!n)continue;for(var i=0;i<CITIES.length;i++){var c=normA(CITIES[i]);if(c===n||n.indexOf(c)===0||c.indexOf(n)===0)return CITIES[i]}}return null}
/* يحدد المدينة والحي من موقع الجوال (أي مكان بالمملكة) */
function locateArea(done){
  if(!navigator.geolocation)return done(null,'جهازك ما يدعم تحديد الموقع');
  navigator.geolocation.getCurrentPosition(function(p){
    fetch('https://nominatim.openstreetmap.org/reverse?format=json&zoom=16&accept-language=ar&lat='+p.coords.latitude+'&lon='+p.coords.longitude)
      .then(function(r){return r.json()}).then(function(j){var a=j.address||{};
        var city=matchCity([a.city,a.town,a.village,a.county,a.state_district,a.municipality]);
        var raw=[a.neighbourhood,a.suburb,a.quarter,a.residential,a.city_district].filter(Boolean);
        var hood=city==='الرياض'?matchHood(raw,HOODS):(raw[0]?String(raw[0]).replace(/^حي\s+/,'').trim():null);
        if(!city)return done(null,'ما عرفنا مدينتك، اخترها من القائمة');
        done({city:city,hood:hood||null,lat:p.coords.latitude,lng:p.coords.longitude},null)}).catch(function(){done(null,'ما قدرنا نحدد موقعك، اختر مدينتك')})},
    function(){done(null,'ما سمحت بالموقع، اختر مدينتك وحيّك')},{timeout:12000,maximumAge:600000})}
function locateHood(list,done){
  if(!navigator.geolocation)return done(null,'جهازك ما يدعم تحديد الموقع');
  navigator.geolocation.getCurrentPosition(function(p){
    fetch('https://nominatim.openstreetmap.org/reverse?format=json&zoom=16&accept-language=ar&lat='+p.coords.latitude+'&lon='+p.coords.longitude)
      .then(function(r){return r.json()}).then(function(j){var a=j.address||{};
        var h=matchHood([a.neighbourhood,a.suburb,a.quarter,a.residential,a.city_district,a.district],list);
        done(h,h?null:'ما عرفنا حيّك، اختره من القائمة')}).catch(function(){done(null,'ما قدرنا نحدد موقعك، اختر حيّك')})},
    function(){done(null,'ما سمحت بالموقع، اختر حيّك من القائمة')},{enableHighAccuracy:false,timeout:10000,maximumAge:600000})}

/* ---------- تثبيت التطبيق (PWA) ---------- */
if(false&&'serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}

/* ---------- خريطة خفيفة (OpenStreetMap) بدون مكتبات ---------- */
function osmMap(box,opt){opt=opt||{};var z=opt.zoom||13,cLat=opt.lat||24.7136,cLng=opt.lng||46.6753,T=256,marks=[],W=0,Hh=0;
  box.classList.add('omap');box.replaceChildren();var tiles=el('div','otiles'),pins=el('div','opins');box.appendChild(tiles);box.appendChild(pins);
  var attr=el('a','oattr','© OpenStreetMap');attr.href='https://www.openstreetmap.org/copyright';attr.target='_blank';attr.rel='noopener';box.appendChild(attr);
  var zc=el('div','ozoom');var zi=el('button','','+'),zo=el('button','','−');zi.type=zo.type='button';zi.setAttribute('aria-label','تكبير');zo.setAttribute('aria-label','تصغير');zi.onclick=function(){setZ(z+1)};zo.onclick=function(){setZ(z-1)};zc.appendChild(zi);zc.appendChild(zo);box.appendChild(zc);
  function px(lat,lng,zz){var s=T*Math.pow(2,zz),x=(lng+180)/360*s,r=lat*Math.PI/180,y=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*s;return[x,y]}
  function ll(x,y,zz){var s=T*Math.pow(2,zz),lng=x/s*360-180,n=Math.PI-2*Math.PI*y/s,lat=180/Math.PI*Math.atan(.5*(Math.exp(n)-Math.exp(-n)));return[lat,lng]}
  function draw(){W=box.clientWidth;Hh=box.clientHeight;var c=px(cLat,cLng,z),x0=c[0]-W/2,y0=c[1]-Hh/2,n=Math.pow(2,z);tiles.replaceChildren();
    for(var tx=Math.floor(x0/T);tx<=Math.floor((x0+W)/T);tx++)for(var ty=Math.floor(y0/T);ty<=Math.floor((y0+Hh)/T);ty++){if(ty<0||ty>=n)continue;var i=el('img');i.alt='';i.draggable=false;i.src='https://tile.openstreetmap.org/'+z+'/'+(((tx%n)+n)%n)+'/'+ty+'.png';i.style.left=(tx*T-x0)+'px';i.style.top=(ty*T-y0)+'px';tiles.appendChild(i)}
    marks.forEach(function(m){var p=px(m.lat,m.lng,z);m.el.style.left=(p[0]-x0)+'px';m.el.style.top=(p[1]-y0)+'px'})}
  function setZ(v){z=Math.max(10,Math.min(18,v));draw()}
  var drag=null;box.addEventListener('pointerdown',function(e){if(e.target.closest('button,a'))return;drag={x:e.clientX,y:e.clientY,c:px(cLat,cLng,z),moved:false};box.setPointerCapture(e.pointerId)});
  box.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;var q=ll(drag.c[0]-dx,drag.c[1]-dy,z);cLat=q[0];cLng=q[1];draw()});
  box.addEventListener('pointerup',function(e){var d=drag;drag=null;if(d&&!d.moved&&opt.onTap){var r=box.getBoundingClientRect(),c=px(cLat,cLng,z),q=ll(c[0]-W/2+(e.clientX-r.left),c[1]-Hh/2+(e.clientY-r.top),z);opt.onTap(q[0],q[1])}});
  box.addEventListener('wheel',function(e){e.preventDefault();setZ(z+(e.deltaY<0?1:-1))},{passive:false});
  var api={add:function(m){m.el=m.el||el('button','opin '+(m.cls||''),m.label||'');m.el.type='button';if(m.title)m.el.setAttribute('aria-label',m.title);if(m.onClick)m.el.onclick=function(ev){ev.stopPropagation();m.onClick()};pins.appendChild(m.el);marks.push(m);draw();return m},
    clear:function(){marks.forEach(function(m){m.el.remove()});marks=[]},center:function(lat,lng,zz){cLat=lat;cLng=lng;if(zz)z=zz;draw()},redraw:draw,get:function(){return{lat:cLat,lng:cLng,zoom:z}}};
  setTimeout(draw,0);window.addEventListener('resize',draw);return api}

/* ---------- قراءة كود QR بالكاميرا ---------- */
function qrScanner(video,onCode,onErr){var stream=null,stop=false,det=null,cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true});
  function loadJsQR(){return new Promise(function(res,rej){if(window.jsQR)return res();var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';s.onload=function(){window.jsQR?res():rej()};s.onerror=rej;document.head.appendChild(s)})}
  function tick(){if(stop)return;if(video.readyState>=2){
      if(det){det.detect(video).then(function(r){if(r&&r[0]&&r[0].rawValue){end();onCode(r[0].rawValue)}else requestAnimationFrame(tick)}).catch(function(){det=null;requestAnimationFrame(tick)});return}
      if(window.jsQR){var w=video.videoWidth,h=video.videoHeight,k=Math.min(1,640/Math.max(w,h));cv.width=w*k;cv.height=h*k;cx.drawImage(video,0,0,cv.width,cv.height);var d=cx.getImageData(0,0,cv.width,cv.height),r=jsQR(d.data,cv.width,cv.height,{inversionAttempts:'dontInvert'});if(r&&r.data){end();return onCode(r.data)}}}
    requestAnimationFrame(tick)}
  function end(){stop=true;if(stream)stream.getTracks().forEach(function(t){t.stop()});video.srcObject=null}
  (async function(){try{if('BarcodeDetector' in window){try{var f=await BarcodeDetector.getSupportedFormats();if(f.indexOf('qr_code')>-1)det=new BarcodeDetector({formats:['qr_code']})}catch(e){}}
      if(!det)await loadJsQR();
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});if(stop){end();return}video.srcObject=stream;video.setAttribute('playsinline','');await video.play();tick()}
    catch(e){end();onErr&&onErr(e&&e.name==='NotAllowedError'?'ما سمحت بالكاميرا. اسمح لها من إعدادات المتصفح، أو اكتب الرقم.':'ما قدرنا نشغّل الكاميرا. اكتب رقم العضوية بدلها.')}})();
  return{stop:end}}
