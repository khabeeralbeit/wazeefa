// بناء قسم التدريب والاستشارات: شركات + كورسات
// يقرأ data/training/companies.json ويكتب صفحات ثابتة تحت training/
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/training/companies.json'), 'utf8'));
const UPDATED = DATA.updated; // 2026-12-23
const BASE = 'https://khabeeralbeit.com/wazeefa';

const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

function digits(s){ return String(s).replace(/[0-9]/g, d => AR_DIGITS[+d]); }
const LATIN_MAP = [
  [/\bPower\s*BI\b/gi,'باور بي آي'],[/\bExcel\b/gi,'إكسل'],[/\bTVTC\b/gi,'المؤسسة العامة للتدريب التقني والمهني'],
  [/\bTQM\b/gi,'إدارة الجودة الشاملة'],[/\bTOT\b/gi,'تدريب المدربين'],[/\bOSHA\b/gi,'أوشا'],[/\bEIA\b/gi,'تقييم الأثر البيئي'],
  [/\bWBS\b/gi,'هيكل تجزئة العمل'],[/\bDAX\b/gi,'دالة تحليل البيانات'],[/\bPrimavera\s*P6\b/gi,'بريمافيرا'],
  [/\bKPIs?\b/gi,'مؤشرات الأداء'],[/\bHR\b/gi,'الموارد البشرية'],[/\bPMP\b/gi,'إدارة المشاريع الاحترافية'],
  [/\bSHRM[-\s]?CP\b/gi,'شهادة محترف الموارد البشرية'],[/\baPHRi\b/gi,'أخصائي الموارد البشرية المعتمد'],
  [/\bGRCP\b/gi,'أخصائي الحوكمة والمخاطر'],[/\bRMP\b/gi,'محترف إدارة المخاطر'],[/\bPHRi\b/gi,'الموارد البشرية المعتمد'],
  [/\bSTEP\b/gi,'ستيب'],[/\bIELTS\b/gi,'الآيلتس'],[/\bTOEFL\b/gi,'التوفل'],[/\bP6\b/gi,'بريمافيرا'],
  [/\bAI\b/gi,'الذكاء الاصطناعي'],[/\bLSA\b/gi,'مساعد دعم التعلم'],[/\bTOT\b/gi,'تدريب المدربين'],
];
// نص واجهة عربي بالكامل: نحوّل الأرقام ونستبدل المصطلحات اللاتينية المعروفة، وننظّف أي لاتيني متبقٍ
function ar(s){
  if (s === undefined || s === null) return '';
  let t = String(s);
  for (const [re, rep] of LATIN_MAP) t = t.replace(re, rep);
  t = t.replace(/[A-Za-z][A-Za-z0-9&+.\-]*/g, ' ');
  t = t.replace(/\s{2,}/g, ' ').replace(/\s+([،.:؛])/g, '$1').trim();
  return digits(t);
}
function fmtDate(iso){
  const [y,m,d] = iso.split('-').map(Number);
  return digits(d) + ' ' + MONTHS[m-1] + ' ' + digits(y);
}
function esc(s){ return String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function slugify(s){ return String(s).replace(/[^a-z0-9\-]+/gi,'-').replace(/-+/g,'-').replace(/^-|-$/g,'').toLowerCase(); }

const NAV = '<nav class="mainnav"><a href="/wazeefa/">الرئيسية</a><a href="/wazeefa/jobs/workers/">وظايف عمال وحرفيين</a><a href="/wazeefa/jobs/from-home/">وظايف من البيت</a><a href="/wazeefa/jobs/remote/">وظايف عن بعد</a><a href="/wazeefa/jobs/abroad/">وظايف بالخارج</a><a href="/wazeefa/training/">تدريب واستشارات</a><a href="/wazeefa/freelancers/">فريلانسرز</a></nav>';

function head({title, desc, canonical}){
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(ar(title))}</title>
<meta name="description" content="${esc(ar(desc))}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(ar(title))}">
<meta property="og:description" content="${esc(ar(desc))}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0f6b5c">
<link rel="manifest" href="/wazeefa/manifest.webmanifest">
<link rel="icon" href="/wazeefa/icons/icon-192.png">
<link rel="apple-touch-icon" href="/wazeefa/icons/icon-192.png">
<link rel="stylesheet" href="/wazeefa/assets/styles.css">
<link rel="stylesheet" href="/wazeefa/assets/training.css">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4118549984665069" crossorigin="anonymous"></script>
</head>
<body>
<header class="top">
  <a class="brand" href="/wazeefa/"><span class="logo">و</span><span>وظيفة</span></a>
  ${NAV}
  <div class="acct"><a class="btn ghost" href="/wazeefa/app/#/login">دخول</a><a class="btn primary" href="/wazeefa/app/#/signup">حساب جديد</a></div>
</header>
`;
}

const FOOT = `<footer class="foot">
  <div><b>وظيفة</b> — وظايف مصر والخليج — بوسيط بشري
    <p class="muted">إحنا وسيط بين الباحث والشركة: بنعرض الوظايف وبنوصّل طلبات المتقدمين. التواصل: <a href="mailto:ahmedhr.business@gmail.com">ahmedhr.business@gmail.com</a></p>
  </div>
  <div class="cols">
    <div><b>أقسام</b><a href="/wazeefa/">الرئيسية</a><a href="/wazeefa/jobs/workers/">وظايف عمال وحرفيين</a><a href="/wazeefa/jobs/from-home/">وظايف من البيت</a><a href="/wazeefa/jobs/remote/">وظايف عن بعد</a><a href="/wazeefa/jobs/abroad/">وظايف بالخارج</a><a href="/wazeefa/training/">تدريب واستشارات</a><a href="/wazeefa/freelancers/">فريلانسرز</a></div>
    <div><b>قسم التدريب</b><a href="/wazeefa/training/companies/">شركات التدريب والاستشارات</a><a href="/wazeefa/training/courses/">الكورسات والدبلومات</a><a href="/wazeefa/training/methodology/">المصادر والمراجعة</a></div>
    <div><b>قانوني</b><a href="/wazeefa/privacy/">سياسة الخصوصية</a><a href="/wazeefa/terms/">الشروط</a><a href="/wazeefa/about/">عن المنصة</a></div>
  </div>
</footer>
<script>if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('/wazeefa/sw.js').catch(()=>{}))}</script>
</body></html>
`;

const ADS_CLIENT = 'ca-pub-4118549984665069';
function adSlot(kind){
  const h = kind==='top' ? 300 : 280;
  return `<div class="ad-slot" style="min-height:${h}px" data-ad="${kind}">
    <span class="ad-lbl">إعلان</span>
    <ins class="adsbygoogle" style="display:block;width:100%;height:${h-30}px"
         data-ad-client="${ADS_CLIENT}" data-ad-format="auto" data-full-width-responsive="true"></ins>
  </div>`;
}

function page({file, title, desc, canonical, body}){
  let b = body;
  b = b.replace('</h1>', '</h1>' + adSlot('top'));
  if (b.includes('<div class="note">')) b = b.replace('<div class="note">', adSlot('mid') + '<div class="note">');
  else b = b.replace('<p class="src">آخر تحديث', adSlot('mid') + '<p class="src">آخر تحديث');
  b = b + '<div class="wrap">' + adSlot('bottom') + '</div>';
  const html = head({title, desc, canonical}) + '<main>' + b + '</main>' + FOOT;
  // تشغيل الوحدات الإعلانية
  const htmlAds = html.replace('</body>', `<script>(function(){var a=document.querySelectorAll('ins.adsbygoogle');for(var i=0;i<a.length;i++){try{(adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}}})();</script></body>`);
  const p = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(p), {recursive:true});
  fs.writeFileSync(p, htmlAds);
  return p;
}

function priceText(c){
  if (!c.price) return 'غير معلن على الموقع';
  return ar(c.price) + ' ' + ar(c.currency);
}
function durText(c){ return c.duration ? ar(c.duration) : 'غير معلن على الموقع'; }
function delText(c){ return c.delivery ? ar(c.delivery) : 'غير معلن على الموقع'; }
function summary(x){
  const parts=[];
  if (x.duration) parts.push(ar(x.duration));
  if (x.delivery) parts.push(ar(x.delivery));
  if (x.price) parts.push(priceText(x));
  if (x.accreditation) parts.push(ar(x.accreditation));
  return parts.length ? parts.join(' · ') : 'التفاصيل والمصدر عند الجهة';
}


const FIELDS = [
  {slug:'hr', name:'موارد بشرية', job:'/wazeefa/jobs/hr/', desc:'شهادات ودبلومات الموارد البشرية والتوظيف والرواتب وإدارة الأداء'},
  {slug:'corporate', name:'سوفت سكيلز وتدريب مؤسسي', job:'/wazeefa/jobs/managers/', desc:'مهارات القيادة والتواصل والعرض والتفاوض وبرامج تدريب فرق الشركات'},
  {slug:'management', name:'إدارة ومشاريع', job:'/wazeefa/jobs/managers/', desc:'إدارة المشاريع والجودة والمخاطر والتخطيط الاستراتيجي'},
  {slug:'finance', name:'محاسبة ومالية', job:'/wazeefa/jobs/specialists/', desc:'المحاسبة والتحليل المالي والموازنات والتداول'},
  {slug:'safety', name:'سلامة وصحة مهنية', job:'/wazeefa/jobs/technicians/', desc:'السلامة والصحة المهنية والدفاع المدني وتقييم المخاطر'},
  {slug:'technical', name:'فني ومهني', job:'/wazeefa/jobs/technicians/', desc:'التدريب الفني والصيانة والكهرباء والتبريد والهندسة'},
  {slug:'data', name:'بيانات وذكاء اصطناعي', job:'/wazeefa/jobs/remote/', desc:'تحليل البيانات والحاسب والذكاء الاصطناعي والأمن السيبراني'},
  {slug:'languages', name:'لغات واختبارات دولية', job:'/wazeefa/jobs/specialists/', desc:'الإنجليزية والآيلتس والستيب والتوفل واللغات الأخرى'},
  {slug:'education', name:'تعليم وتربية خاصة', job:'/wazeefa/jobs/education/', desc:'دعم التعلم والتربية الخاصة وتنمية الطفل'},
  {slug:'law', name:'قانون وأنظمة', job:'/wazeefa/jobs/executive/', desc:'الأنظمة التجارية والعمل والصياغة القانونية'},
  {slug:'mba', name:'ماجستير إدارة أعمال ودراسات عليا', job:'/wazeefa/jobs/executive/', desc:'برامج الماجستير والدبلومات العليا في إدارة الأعمال'},
];
const FIELD = Object.fromEntries(FIELDS.map(f=>[f.slug,f]));
const FIELD_RULES = [
  [/محاسب|مالي|مالية|تداول|أسهم|موازن|نسب مالية|قوائم مالية/i,'finance'],
  [/سلامة|صحة مهنية|أوشا|حريق|إخلاء|مخاطر بيئية|مراقب السلامة/i,'safety'],
  [/موارد بشرية|توظيف|رواتب|جدارات|شؤون العاملين|استقطاب/i,'hr'],
  [/قانون|نظام العمل|لوائح|مذكرات/i,'law'],
  [/حاسب|إكسل|بيانات|ذكاء|أمن سيبراني|حوكمة تقنية|رقمي/i,'data'],
  [/إنجليزي|آيلتس|ستيب|توفل|لغة|فرنسية|إسبانية|صوتيات/i,'languages'],
  [/مشروع|مشاريع|جودة|سيجما|كايزن|مخاطر|تخطيط|استراتيجي|تميز|لوجست|مشتريات/i,'management'],
  [/سكرتارية|مكتبية|قيادة|تفاوض|إلقاء|تواصل|عرض|مدير|إدارة الوقت|ذكاء اجتماعي|سياحة|فندق/i,'corporate'],
  [/فني|صيانة|كهرباء|تبريد|هندسة|محرك|لحام/i,'technical'],
  [/طفولة|توحد|تربية|تعلم|مواهب/i,'education'],
  [/ماجستير|إم بي إيه|دراسات عليا/i,'mba'],
];
function fieldOf(course, company){
  for (const [re,f] of FIELD_RULES) if (re.test(course.title)) return f;
  if (company.fields && company.fields.length) return company.fields[0];
  return 'management';
}
const ACCRED = {
  khda:{name:'هيئة المعرفة والتنمية البشرية', country:'الإمارات', about:'الجهة الرسمية المرخِّصة لمؤسسات التعليم والتدريب في دبي. المعهد المرخّص منها يعرض رقم ترخيصه على موقعه.'},
  tvtc:{name:'المؤسسة العامة للتدريب التقني والمهني', country:'السعودية', about:'الجهة الحكومية المسؤولة عن التدريب التقني والمهني في المملكة، وتمنح الاعتماد لبرامج المعاهد الأهلية.'},
  'mohe-om':{name:'وزارة التعليم العالي والبحث العلمي والابتكار', country:'عُمان', about:'الجهة التي تعتمد معاهد التدريب وبرامجها في سلطنة عُمان.'},
  'mol-om':{name:'وزارة العمل', country:'عُمان', about:'ترخّص معاهد التدريب المهني في سلطنة عُمان.'},
  hrci:{name:'معهد شهادات الموارد البشرية', country:'الولايات المتحدة', about:'جهة شهادات الموارد البشرية التي تقدّم اختباراتها على مدار السنة، ومن أشهر شهاداتها أخصائي الموارد البشرية المحترف والمتقدّم والنخبة.', certs:['أخصائي موارد بشرية مبتدئ','محترف الموارد البشرية','محترف الموارد البشرية المتقدم','محترف الموارد البشرية العالمي']},
  shrm:{name:'جمعية إدارة الموارد البشرية', country:'الولايات المتحدة', about:'أكبر جمعية للموارد البشرية في العالم، وتمنح شهادتين أساسيتين: المحترف المعتمد في الموارد البشرية، والمحترف المتقدم في الموارد البشرية.', certs:['محترف الموارد البشرية المعتمد','محترف الموارد البشرية المتقدم']},
  cipd:{name:'المعهد المعتمد للموارد البشرية والتطوير', country:'المملكة المتحدة', about:'هيئة مهنية بريطانية للموارد البشرية وتطوير الأفراد، بعضوية تتجاوز ١٦٠ ألف عضو. المؤهلات فيها مستويات مختلفة، وبتتدرّس بطريقتين: مؤهلات المعهد نفسه، أو برامج جامعية معتمدة منه.', certs:['مؤهل المستوى الثالث','مؤهل المستوى الخامس','مؤهل المستوى السابع المتقدم']},
};
function accredOf(course){
  const t = course.accreditation || '';
  if (/هيئة المعرفة/.test(t)) return 'khda';
  if (/التدريب التقني/.test(t)) return 'tvtc';
  if (/وزارة التعليم العالي/.test(t)) return 'mohe-om';
  if (/وزارة العمل/.test(t)) return 'mol-om';
  if (/الموارد البشرية المعتمد|محترف الموارد البشرية|أخصائي الموارد البشرية|أخصائي الحوكمة/.test(course.title)) return 'shrm';
  return null;
}

const COUNTRY_ORDER = ['مصر','السعودية','الإمارات','الكويت','قطر','عُمان','البحرين','المملكة المتحدة'];


// فهرسة الكورسات
let allCourses = [];
for (const c of DATA.companies){
  c.slug = c.slug || slugify(c.latin || c.name);
  c.courses = c.courses || [];
  c.fields = c.fields || [];
  c.courses.forEach((x, i) => {
    x.slug = c.slug + '-' + String(i+1).padStart(2,'0');
    x.company = c;
    x.field = x.field || fieldOf(x, c);
    x.accred = x.accred || accredOf(x);
    if (c.fields && x.field && !c.fields.includes(x.field)) c.fields.push(x.field);
    allCourses.push(x);
  });
}
const countries = COUNTRY_ORDER.filter(k => DATA.companies.some(c => c.country === k));
const totalCourses = allCourses.length;

// ===== الصفحة الرئيسية للقسم =====
function hub(){
  const stats = `<div class="stats">
    <div class="stat"><b>${digits(DATA.companies.length)}</b><span>شركة ومعهد</span></div>
    <div class="stat"><b>${digits(totalCourses)}</b><span>كورس ودبلوم</span></div>
    <div class="stat"><b>${digits(countries.length)}</b><span>دول</span></div>
  </div>`;
  const recent = allCourses.slice(-6).reverse().map(c => `<a class="card jobcard" href="/wazeefa/training/courses/${c.slug}/" style="display:block;color:inherit">
      <div class="jobtop"><h3>${esc(ar(c.title))}</h3><span class="badge">${esc(ar(c.company.name))}</span></div>
      <p class="muted">${esc(summary(c))}</p></a>`).join('');
  return page({
    file: 'training/index.html',
    title: 'التدريب والاستشارات — شركات وكورسات معتمدة | وظيفة',
    desc: 'دليل شركات التدريب والاستشارات في مصر والخليج بعناوينها وطرق التواصل المنشورة رسميًا، وكورسات ودبلومات معتمدة بمصادرها الرسمية.',
    canonical: BASE + '/training/',
    body: `<div class="wrap">
      <h1>التدريب والاستشارات</h1>
      <div class="card"><p class="pre">القسم ده بيجمع حاجتين: الشركات والمعاهد اللي بتدرّب وبتستشير في مصر والخليج، بعناوينها وطرق التواصل اللي هي نفسها منشورة على موقعها، والكورسات والدبلومات المعتمدة اللي بتأهل للوظايف اللي على المنصة.

الفرق بسيط: الوظيفة شغل بمرتب، والكورس استثمار في مهارة. الاتنين مكمّلين لبعض، وكل صفحة هنا ليها مصدر رسمي وتاريخ آخر تحديث.</p></div>
      ${stats}
      <div class="grid">
        <a class="tile" href="/wazeefa/training/companies/">شركات التدريب والاستشارات</a>
        <a class="tile" href="/wazeefa/training/courses/">الكورسات والدبلومات المعتمدة</a>
        <a class="tile" href="/wazeefa/training/saudi/">التدريب في السعودية</a>
        <a class="tile" href="/wazeefa/training/keywords/">أشهر عمليات البحث</a>
        <a class="tile" href="/wazeefa/training/dates/">الدفعات القادمة</a>
        <a class="tile" href="/wazeefa/training/accreditation/">جهات الاعتماد</a>
        <a class="tile" href="/wazeefa/training/methodology/">المصادر والمراجعة</a>
      </div>
      <h2>ابحث بالمجال</h2>
      <div class="grid">${FIELDS.map(f=>`<a class="tile" href="/wazeefa/training/courses/?field=${f.slug}">${f.name}<br><span class="muted">${digits(allCourses.filter(x=>x.field===f.slug).length)} كورس</span></a>`).join('')}</div>
      <h2>آخر ما أضفنا</h2>
      <div class="list">${recent}</div>
      <h2>إزاي بنختار الشركات</h2>
      <p class="muted">بنعرض الشركة بس لما يكون على موقعها الرسمي محتوى كفاية: خدماتها، وطرق التواصل أو العنوان. مفيش أرقام ولا عناوين من مواقع تانية، ومفيش نقل من أدلة أو مواقع وسيطة. <a href="/wazeefa/training/methodology/">التفاصيل</a>.</p>
      <h2>عندك شركة تدريب أو كورس معتمد؟</h2>
      <p class="muted">ابعت لنا على <a href="mailto:ahmedhr.business@gmail.com">ahmedhr.business@gmail.com</a> ولينك صفحة الكورس أو الشركة على موقعك الرسمي، ونراجعه وننشره.</p>
      <p class="src">آخر تحديث للقسم: ${fmtDate(UPDATED)}</p>
    </div>`
  });
}


// ===== شريط البحث والفلترة =====
function filterBar(kind){
  const chipsField = FIELDS.map(f=>`<button class="chip" data-k="f" data-v="${f.slug}">${f.name}</button>`).join('');
  const chipsCountry = countries.map(k=>`<button class="chip" data-k="c" data-v="${k}">${k}</button>`).join('');
  return `<div class="fbar">
    <input id="q" class="inp" type="search" placeholder="${kind==='courses'?'ابحث باسم الكورس أو الجهة':'ابحث باسم الشركة أو المدينة'}" aria-label="بحث">
    <div class="chips" id="chips">
      <button class="chip on" data-k="all" data-v="">الكل</button>
      ${chipsField}
    </div>
    <div class="chips" id="chips2">${chipsCountry}</div>
    <p class="muted" id="count"></p>
  </div>
  <script>
  document.addEventListener('DOMContentLoaded',function(){
    var q=document.getElementById('q'), cards=[].slice.call(document.querySelectorAll('[data-s]'));
    var cnt=document.getElementById('count'), chips=[].slice.call(document.querySelectorAll('.chip[data-k]'));
    var state={f:'',c:''};
    var p=new URLSearchParams(location.search);
    if(p.get('field')) state.f=p.get('field');
    if(p.get('country')) state.c=p.get('country');
    function apply(){
      var t=(q.value||'').trim();
      var n=0;
      cards.forEach(function(el){
        var ok=(!t || el.getAttribute('data-s').indexOf(t)>-1) &&
               (!state.f || el.getAttribute('data-f')===state.f) &&
               (!state.c || el.getAttribute('data-c')===state.c);
        el.style.display=ok?'':'none'; if(ok)n++;
      });
      cnt.textContent='النتايج: '+n;
      chips.forEach(function(ch){
        var k=ch.getAttribute('data-k'), v=ch.getAttribute('data-v');
        var on=(k==='all')?(!state.f&&!state.c):(state[k]===v);
        ch.classList.toggle('on',on);
      });
    }
    chips.forEach(function(ch){
      ch.addEventListener('click',function(){
        var k=ch.getAttribute('data-k'), v=ch.getAttribute('data-v');
        if(k==='all'){state.f='';state.c='';}
        else state[k]=(state[k]===v?'':v);
        apply();
      });
    });
    q.addEventListener('input',apply);
    apply();
  });
  </script>`;
}

// ===== فهرس الشركات =====
function companiesIndex(){
  const cards = DATA.companies.map(c=>{
    const f = (c.fields&&c.fields.length?c.fields:['management']).map(x=>FIELD[x]?FIELD[x].name:'').filter(Boolean);
    const s = (c.name+' '+(c.latin||'')+' '+(c.city||'')+' '+c.country+' '+(c.specialities||[]).join(' ')).toLowerCase();
    return `<a class="card jobcard" data-s="${esc(s)}" data-f="${(c.fields&&c.fields[0])||'management'}" data-c="${esc(c.country)}" href="/wazeefa/training/companies/${c.slug}/" style="display:block;color:inherit">
      <div class="jobtop"><h3>${esc(ar(c.name))}</h3><span class="when">${digits(c.courses.length)} كورس</span></div>
      <div class="co">${esc(ar(c.type))}${c.city? ' · '+esc(ar(c.city)):''} · ${esc(ar(c.country))}</div>
      <div class="tags">${f.map(x=>`<span class="badge">${esc(ar(x))}</span>`).join('')}</div>
    </a>`;
  }).join('');
  return page({file:'training/companies/index.html',
    title:'شركات التدريب والاستشارات في مصر والخليج | وظيفة',
    desc:'دليل شركات ومعاهد التدريب والاستشارات في مصر والسعودية والإمارات وعُمان والبحرين، بالعنوان وطرق التواصل المنشورة على كل موقع رسمي.',
    canonical: BASE + '/training/companies/',
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / شركات التدريب والاستشارات</p>
      <h1>شركات التدريب والاستشارات</h1>
      <p class="pre">كل شركة هنا ليها صفحة بمجالها وخدماتها والعنوان وطرق التواصل اللي هي منشورة على موقعها الرسمي. ابحث بالاسم أو اختار المجال أو الدولة.</p>
      ${filterBar('companies')}
      <div class="list">${cards}</div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`});
}


// ===== صفحة شركة =====
function companyPage(c){
  const contact = [];
  if (c.address) contact.push(`<div class="row"><b>العنوان</b><span>${esc(ar(c.address))}</span></div>`);
  for (const ph of (c.phones||[])) contact.push(`<div class="row"><b>هاتف${c.phones_note? ' / '+esc(ar(c.phones_note)):''}</b><span><a href="tel:${esc(ph)}" dir="ltr">${esc(ar(ph))}</a></span></div>`);
  for (const e of (c.emails||[])) contact.push(`<div class="row"><b>بريد إلكتروني</b><span><a href="mailto:${esc(e)}" dir="ltr">${esc(ar(e))}</a></span></div>`);
  contact.push(`<div class="row"><b>الموقع</b><span><a href="${esc(c.site)}" target="_blank" rel="noopener">زيارة الموقع الرسمي</a></span></div>`);

  const fields = (c.fields&&c.fields.length?c.fields:['management']).map(f=>FIELD[f]).filter(Boolean);
  const courses = c.courses.length ? `<div class="list">${c.courses.map(x => `<a class="card jobcard" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
      <div class="jobtop"><h3>${esc(ar(x.title))}</h3></div>
      <p class="muted">${esc(summary(x))}</p></a>`).join('')}</div>`
    : '<div class="empty"><b>مفيش كورسات معلنة على الموقع حاليًا</b><p>الشركة منشورة ببياناتها الرسمية، وأول ما تنشر كورسات هتتضاف هنا.</p></div>';

  return page({
    file:`training/companies/${c.slug}/index.html`,
    title:`${c.name} — ${[c.city,c.country].filter(Boolean).join('، ')} | دليل التدريب`,
    desc:`${c.name}: ${c.type} في ${[c.city,c.country].filter(Boolean).join('، ')}. ${(c.services||[]).slice(0,2).join('، ')}. العنوان وطرق التواصل من الموقع الرسمي.`,
    canonical: `${BASE}/training/companies/${c.slug}/`,
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / <a href="/wazeefa/training/companies/">شركات التدريب والاستشارات</a> / ${esc(ar(c.name))}</p>
      <h1>${esc(ar(c.name))}</h1>
      <div class="tags"><span class="badge ok">${esc(ar(c.type))}</span>${c.city?`<span class="badge">${esc(ar(c.city))}</span>`:''}<span class="badge">${esc(ar(c.country))}</span>${c.employment?`<span class="badge warn">فيه مسارات منتهية بالتوظيف</span>`:''}${(c.specialities||[]).map(s2=>`<span class="badge">${esc(ar(s2))}</span>`).join('')}</div>
      <div class="card"><h2>عن الشركة</h2><p class="pre">${esc(ar(c.about))}</p></div>
      <div class="card"><h2>الخدمات</h2><ul class="svc">${(c.services||[]).map(s2=>`<li>${esc(ar(s2))}</li>`).join('')}</ul></div>
      ${fields.length?`<div class="card"><h2>المجالات</h2><div class="chips">${fields.map(f=>`<a class="chip" href="/wazeefa/training/courses/?field=${f.slug}">${f.name}</a>`).join('')}</div></div>`:''}
      <div class="card"><h2>العنوان وطرق التواصل</h2>
        <p class="muted">كلها منشورة على الموقع الرسمي للشركة.</p>
        <div class="kv">${contact.join('')}</div>
      </div>
      <h2>الكورسات والدبلومات (${digits(c.courses.length)})</h2>
      ${c.courses.length?`<p><a class="btn soft" href="/wazeefa/training/companies/${c.slug}/catalog/">شوف الكتالوج كامل في صفحة واحدة</a></p>`:''}
      ${courses}
      <div class="note"><b>المصادر</b>
        <ul class="svc">${(c.sources||[{label:'الموقع الرسمي',url:c.site}]).map(s2=>`<li><a href="${esc(s2.url)}" target="_blank" rel="noopener nofollow">${esc(ar(s2.label))}</a></li>`).join('')}</ul>
        <p class="src">آخر تحديث للصفحة: ${fmtDate(UPDATED)}</p>
      </div>
      <p class="src"><a href="/wazeefa/training/companies/">رجوع لفهرس الشركات</a></p>
    </div>`
  });
}

// ===== فهرس الكورسات =====

function coursesIndex(){
  const cards = allCourses.map(x=>{
    const c=x.company;
    const s=(x.title+' '+c.name+' '+c.city+' '+c.country+' '+FIELD[x.field].name).toLowerCase();
    return `<a class="card jobcard" data-s="${esc(s)}" data-f="${x.field}" data-c="${esc(c.country)}" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
      <div class="jobtop"><h3>${esc(ar(x.title))}</h3><span class="when">${x.duration?esc(ar(x.duration)):''}</span></div>
      <div class="co">${esc(ar(c.name))}${c.city? ' · '+esc(ar(c.city)):''}</div>
      <div class="tags"><span class="badge">${esc(FIELD[x.field].name)}</span>${x.delivery?`<span class="badge">${esc(ar(x.delivery))}</span>`:''}${x.price?`<span class="badge ok">${esc(priceText(x))}</span>`:''}${x.accred?`<span class="badge ok">معتمد من ${esc(ACCRED[x.accred].name)}</span>`:''}</div>
    </a>`;
  }).join('');
  return page({file:'training/courses/index.html',
    title:'الكورسات والدبلومات المعتمدة في مصر والخليج | وظيفة',
    desc:'كورسات ودبلومات معتمدة من جهات تدريب رسمية في مصر والسعودية والإمارات وعُمان والبحرين: المدة وطريقة الدراسة والسعر والاعتماد والمصدر.',
    canonical: BASE + '/training/courses/',
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / الكورسات والدبلومات</p>
      <h1>الكورسات والدبلومات المعتمدة</h1>
      <p class="pre">كل كورس هنا ليه صفحة بالمدة وطريقة الدراسة والسعر لو معلن، وجهة الاعتماد، ولينك المصدر الرسمي. الأسماء والأسعار والمواعيد بتتغير، فاتأكد من صفحة الجهة قبل ما تدفع.</p>
      <div class="stats">
        <div class="stat"><b>${digits(totalCourses)}</b><span>كورس ودبلوم</span></div>
        <div class="stat"><b>${digits(DATA.companies.filter(c=>c.courses.length).length)}</b><span>جهة مقدّمة</span></div>
        <div class="stat"><b>${digits(countries.length)}</b><span>دول</span></div>
      </div>
      ${filterBar('courses')}
      <div class="list">${cards}</div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`});
}

// ===== فهرس جهات الاعتماد =====
function accreditationIndex(){
  const used = Object.keys(ACCRED).filter(k=>allCourses.some(x=>x.accred===k));
  return page({file:'training/accreditation/index.html',
    title:'جهات الاعتماد في التدريب — إيه معناها | وظيفة',
    desc:'شرح جهات اعتماد الشهادات التدريبية في مصر والخليج، والجهات اللي بتعتمد الكورسات المنشورة في دليل التدريب.',
    canonical: BASE + '/training/accreditation/',
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / جهات الاعتماد</p>
      <h1>جهات الاعتماد</h1>
      <p class="pre">«شهادة معتمدة» كلمة بتتكرر كتير. هنا بنشرح الجهة اللي بتمنح الاعتماد، ومين من الجهات عندنا معتمد منها.</p>
      <div class="list">${used.map(k=>{
        const n=allCourses.filter(x=>x.accred===k).length;
        return `<a class="card jobcard" href="/wazeefa/training/accreditation/${k}/" style="display:block;color:inherit">
          <div class="jobtop"><h3>${esc(ACCRED[k].name)}</h3><span class="when">${digits(n)} كورس عندنا</span></div>
          <div class="co">${esc(ACCRED[k].country)}</div>
        </a>`;}).join('')}</div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`});
}
function accreditationPage(k){
  const a=ACCRED[k];
  const cs=allCourses.filter(x=>x.accred===k);
  return page({file:`training/accreditation/${k}/index.html`,
    title:`${a.name} — جهة اعتماد | دليل التدريب`,
    desc:`${a.name} في ${a.country}: إيه هي، وإيه الكورسات المعتمدة منها في دليل التدريب.`,
    canonical:`${BASE}/training/accreditation/${k}/`,
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / <a href="/wazeefa/training/accreditation/">جهات الاعتماد</a> / ${esc(ar(a.name))}</p>
      <h1>${esc(ar(a.name))}</h1>
      <div class="tags"><span class="badge ok">${esc(ar(a.country))}</span><span class="badge">${digits(cs.length)} كورس عندنا</span></div>
      <div class="card"><h2>إيه هي</h2><p class="pre">${esc(ar(a.about))}</p></div>
      ${a.certs?`<div class="card"><h2>الشهادات</h2><ul class="svc">${a.certs.map(c=>`<li>${esc(ar(c))}</li>`).join('')}</ul></div>`:''}
      ${(function(){const provs=[...new Set(cs.map(x=>x.company.slug))].map(sl=>DATA.companies.find(c=>c.slug===sl)).filter(Boolean);
        return provs.length?`<div class="card"><h2>مين بيدرّسها عندنا</h2><div class="chips">${provs.map(c=>`<a class="chip" href="/wazeefa/training/companies/${c.slug}/">${esc(ar(c.name))}</a>`).join('')}</div></div>`:'';})()}
      <h2>كورسات معتمدة منها</h2>
      <div class="list">${cs.map(x=>`<a class="card jobcard" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
        <div class="jobtop"><h3>${esc(ar(x.title))}</h3></div>
        <div class="co">${esc(ar(x.company.name))} · ${esc(ar(x.company.country))}</div></a>`).join('') || '<div class="empty">لسه مفيش كورسات منشورة معتمدة من الجهة دي عندنا.</div>'}</div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`});
}

// ===== صفحة كورس =====
function coursePage(x){
  const c = x.company;
  const related = c.courses.filter(y => y.slug !== x.slug).slice(0,4);
  const rows = [
    ['الجهة المقدّمة', `<a href="/wazeefa/training/companies/${c.slug}/">${esc(ar(c.name))}</a>`],
    ['المدينة والدولة', (c.city? esc(ar(c.city)) + '، ' : '') + esc(ar(c.country))],
    ['المجال', `<a href="/wazeefa/training/courses/?field=${x.field}">${esc(FIELD[x.field].name)}</a>`],
    ['المدة', esc(durText(x))],
    ['طريقة الدراسة', esc(delText(x))],
    ['السعر', esc(priceText(x)) + (x.old_price ? ` <span class="muted">(كان ${esc(ar(x.old_price))} ${esc(ar(x.currency))})</span>` : '')],
    ['الاعتماد', x.accred ? `<a href="/wazeefa/training/accreditation/${x.accred}/">${esc(ar(x.accreditation||ACCRED[x.accred].name))}</a>` : (x.accreditation ? esc(ar(x.accreditation)) : 'غير معلن على الموقع')],
  ];
  if (x.dates && x.dates.length) rows.push(['المواعيد القادمة', esc(ar(x.dates.join(' · ')))]);
  return page({
    file:`training/courses/${x.slug}/index.html`,
    title:`${x.title} — ${c.name} | دليل التدريب`,
    desc:`${x.title} من ${c.name} في ${c.city}، ${c.country}. ${x.duration? 'المدة: '+x.duration+'. ':''}${x.price? 'السعر: '+x.price+' '+x.currency+'. ':''}المصدر الرسمي وتاريخ آخر تحديث.`,
    canonical:`${BASE}/training/courses/${x.slug}/`,
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / <a href="/wazeefa/training/courses/">الكورسات والدبلومات</a> / ${esc(ar(x.title))}</p>
      <h1>${esc(ar(x.title))}</h1>
      <div class="tags"><span class="badge ok">${esc(FIELD[x.field].name)}</span>${x.accred?`<span class="badge ok">معتمد من ${esc(ar(ACCRED[x.accred].name))}</span>`:''}${x.delivery?`<span class="badge">${esc(ar(x.delivery))}</span>`:''}</div>
      <div class="card">
        <div class="kv">${rows.map(r=>`<div class="row"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>
      </div>
      ${x.about ? `<div class="card"><h2>عن الكورس</h2><p class="pre">${esc(ar(x.about))}</p></div>` : ''}
      <div class="card"><h2>وبعده إيه؟</h2>
        <p>الكورس ده بيأهل لمجال <b>${esc(FIELD[x.field].name)}</b>. شوف الوظايف المنشورة في نفس المجال على المنصة:</p>
        <a class="btn soft" href="${FIELD[x.field].job}">وظايف ${esc(FIELD[x.field].name)}</a>
      </div>
      <div class="note"><b>المصدر</b>
        <p>الصفحة دي ملخّص من صفحة الجهة نفسها. الأسماء والمواعيد والأسعار بتتغير، فاتأكد من المصدر قبل التسجيل.</p>
        <a class="btn primary" href="${esc(x.source)}" target="_blank" rel="noopener nofollow">صفحة الكورس عند الجهة</a>
        <p class="src">المصدر: <a href="${esc(x.source)}" target="_blank" rel="noopener nofollow">${esc(ar(c.name))}</a> · آخر تحديث: ${fmtDate(UPDATED)}</p>
      </div>
      ${related.length ? `<h2>كورسات تانية من نفس الجهة</h2><div class="list">${related.map(y=>`<a class="card jobcard" href="/wazeefa/training/courses/${y.slug}/" style="display:block;color:inherit"><div class="jobtop"><h3>${esc(ar(y.title))}</h3></div><p class="muted">${esc(summary(y))}</p></a>`).join('')}</div>` : ''}
    </div>`
  });
}



// ===== صفحات الكلمات المفتاحية =====
function inCity(x,city){ const cs = x.company.cities || (x.company.city? [x.company.city]:[]); return cs.includes(city); }
const KEYWORDS = [
  {slug:'riyadh', h:'دورات تدريبية في الرياض', intro:'كل الكورسات المنشورة عندنا في جهات ليها فرع في الرياض، بسعرها ومدتها واعتمادها لو معلنين.', test:x=>inCity(x,'الرياض')},
  {slug:'jeddah', h:'دورات تدريبية في جدة', intro:'كورسات وبرامج في جهات مقرها جدة، من الحاسب والإدارة إلى الإطفاء والسلامة.', test:x=>inCity(x,'جدة')},
  {slug:'dammam', h:'دورات تدريبية في الدمام', intro:'الجهات اللي بتدرّب في الدمام، والكورسات اللي ناشرينها بأسعارها ومدتها.', test:x=>inCity(x,'الدمام')},
  {slug:'khobar', h:'دورات تدريبية في الخبر', intro:'معاهد الخبر والكورسات المنشورة عندها، ومنها الأمن السيبراني والسلامة وأنظمة الجودة.', test:x=>inCity(x,'الخبر')},
  {slug:'employees', h:'دورات معتمدة للموظفين', intro:'دورات موجهة لموظفي الشركات: قيادة وتواصل وأداء، بجهاتها واعتمادها.', test:x=>x.field==='corporate'},
  {slug:'projects', h:'دورات إدارة المشاريع', intro:'دورات إدارة المشاريع والجودة والمخاطر والتخطيط، ومنها التحضير لشهادات إدارة المشاريع.', test:x=>x.field==='management'},
  {slug:'english', h:'دورات اللغة الإنجليزية', intro:'دورات اللغة الإنجليزية والتحضير لاختبارات الآيلتس والستيب والتوفل في مصر والخليج.', test:x=>x.field==='languages'},
  {slug:'computer', h:'دورات الحاسب والبيانات', intro:'دورات الحاسب وتحليل البيانات والذكاء الاصطناعي والأمن السيبراني.', test:x=>x.field==='data'},
  {slug:'tvtc', h:'شهادة معتمدة من التدريب التقني والمهني', intro:'الفرق بين شهادة معتمدة من المؤسسة العامة للتدريب التقني والمهني وشهادة مركز خاص كبير. دي الكورسات المنشورة عندنا باعتماد رسمي منها.', test:x=>x.accred==='tvtc'},
  {slug:'hr-certified', h:'دورة موارد بشرية معتمدة', intro:'دورات الموارد البشرية المنشورة عندنا، ومنها تحضير الشهادات الدولية، مع جهة الاعتماد والمدة والسعر لو معلن.', test:x=>x.field==='hr'},
  {slug:'online', h:'دورات أونلاين بشهادة', intro:'كورسات بتتدرّس أونلاين أو ببث مباشر، وتنفع من أي مكان في مصر أو الخليج.', test:x=>(x.delivery||'').includes('أونلاين')},
  {slug:'employment', h:'تدريب منتهي بالتوظيف', intro:'برامج بتربط التدريب بالتوظيف أو بمكافأة أثناء التدريب. أهم حاجة لأي حد بيدوّر على شغل بعد الكورس.', test:x=>x.employment},
  {slug:'accounting', h:'دورات محاسبة ومالية معتمدة', intro:'دورات المحاسبة والتحليل المالي المنشورة عندنا في مصر والخليج.', test:x=>x.field==='finance'},
  {slug:'safety', h:'دورات سلامة وصحة مهنية', intro:'دورات السلامة والصحة المهنية والإطفاء والأمن الصناعي، ودي من أكتر المجالات طلبًا في الخليج.', test:x=>x.field==='safety'},
  {slug:'hr-international-egypt', h:'شهادات الموارد البشرية الدولية في مصر', intro:'الجهات في مصر اللي بتدرّس شهادات الموارد البشرية الأمريكية والبريطانية، بعناوينها وطرق التواصل المنشورة عندها.', test:x=>x.company.country==='مصر' && ['hrci','shrm','cipd'].includes(x.accred||'')},
];
function keywordPage(k){
  const list = allCourses.filter(k.test);
  if (list.length < 2) return null;
  const comps = [...new Set(list.map(x=>x.company.slug))].map(sl=>DATA.companies.find(c=>c.slug===sl));
  return page({file:`training/keywords/${k.slug}/index.html`,
    title:`${k.h} — جهات وكورسات بمصادرها | وظيفة`,
    desc:`${k.h}: ${digits(list.length)} كورس منشور من ${digits(comps.length)} جهة، بالمدة والسعر وجهة الاعتماد والمصدر الرسمي.`,
    canonical:`${BASE}/training/keywords/${k.slug}/`,
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / <a href="/wazeefa/training/keywords/">أشهر عمليات البحث</a> / ${esc(k.h)}</p>
      <h1>${esc(k.h)}</h1>
      <p class="pre">${esc(k.intro)}</p>
      <div class="stats">
        <div class="stat"><b>${digits(list.length)}</b><span>كورس</span></div>
        <div class="stat"><b>${digits(comps.length)}</b><span>جهة</span></div>
        <div class="stat"><b>${digits([...new Set(comps.map(c=>c.country))].length)}</b><span>دول</span></div>
      </div>
      <div class="list">${list.map(x=>`<a class="card jobcard" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
        <div class="jobtop"><h3>${esc(ar(x.title))}</h3><span class="when">${x.duration?esc(ar(x.duration)):''}</span></div>
        <div class="co">${esc(ar(x.company.name))}${x.company.city? ' · '+esc(ar(x.company.city)):''} · ${esc(ar(x.company.country))}</div>
        <div class="tags">${x.price?`<span class="badge ok">${esc(priceText(x))}</span>`:''}${x.accred?`<span class="badge ok">معتمد من ${esc(ar(ACCRED[x.accred].name))}</span>`:''}${x.delivery?`<span class="badge">${esc(ar(x.delivery))}</span>`:''}</div>
      </a>`).join('')}</div>
      <div class="card"><h2>الجهات في الصفحة</h2><div class="chips">${comps.map(c=>`<a class="chip" href="/wazeefa/training/companies/${c.slug}/">${esc(ar(c.name))}</a>`).join('')}</div></div>
      <p class="src">الأسعار والمدة بتظهر بس لو الجهة ناشرتها على موقعها. آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`});
}
function keywordsIndex(){
  const items = KEYWORDS.map(k=>({k, n:allCourses.filter(k.test).length})).filter(x=>x.n>=2);
  return page({file:'training/keywords/index.html',
    title:'أشهر عمليات البحث في التدريب | وظيفة',
    desc:'الصفحات اللي بتجاوب على أشهر عمليات البحث عن التدريب والكورسات في مصر والسعودية.',
    canonical:BASE+'/training/keywords/',
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / أشهر عمليات البحث</p>
      <h1>أشهر عمليات البحث</h1>
      <p class="pre">كل صفحة هنا بتجاوب على سؤال بيتكرر في البحث، بمحتوى حقيقي من الجهات نفسها: مين بيقدّم، وبكام، وكام مدة، ومعتمد من مين.</p>
      <div class="grid">${items.map(x=>`<a class="tile" href="/wazeefa/training/keywords/${x.k.slug}/">${esc(x.k.h)}<br><span class="muted">${digits(x.n)} كورس</span></a>`).join('')}</div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`});
}

// ===== صفحة السعودية =====
function saudiPage(){
  const ksa = DATA.companies.filter(c=>c.country==='السعودية');
  const ksaCourses = allCourses.filter(x=>x.company.country==='السعودية');
  const gov = ksa.filter(c=>c.type.includes('حكومية')||c.type.includes('مبادرة'));
  const priv = ksa.filter(c=>!(c.type.includes('حكومية')||c.type.includes('مبادرة')));
  const emp = ksaCourses.filter(x=>x.employment);
  const jobFields = ['finance','safety','hr','management','technical','data'];
  const card = c => `<a class="card jobcard" href="/wazeefa/training/companies/${c.slug}/" style="display:block;color:inherit">
      <div class="jobtop"><h3>${esc(ar(c.name))}</h3><span class="when">${digits(c.courses.length)} كورس</span></div>
      <div class="co">${esc(ar(c.type))}${c.city? ' · '+esc(ar(c.city)):''}</div>
      <div class="tags">${(c.specialities||[]).slice(0,3).map(x=>`<span class="badge">${esc(ar(x))}</span>`).join('')}</div></a>`;
  const cities = [...new Set(priv.map(c=>c.city).filter(Boolean))];
  return page({file:'training/saudi/index.html',
    title:'التدريب في السعودية — جهات معتمدة وكورسات ودعم حكومي | وظيفة',
    desc:'دليل جهات التدريب المعتمدة في السعودية (الرياض وجدة والدمام والخبر)، وكورسات مرتبطة بسوق العمل، والتدريب المنتهي بالتوظيف، وبرامج الدعم الحكومي.',
    canonical: BASE + '/training/saudi/',
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / السعودية</p>
      <h1>التدريب في السعودية</h1>
      <p class="pre">السعودية هي السوق التاني عندنا بعد مصر. الصفحة دي بتجمع كل حاجة تخص التدريب هناك: الجهات الحكومية والمبادرات اللي بتدعم التدريب، والجهات المرخّصة، والكورسات المرتبطة بسوق العمل، والبرامج اللي بتوظّف بعد التدريب — ودي اللي بتفرق لأي حد بيفكر يسافر.</p>
      <div class="stats">
        <div class="stat"><b>${digits(ksa.length)}</b><span>جهة سعودية</span></div>
        <div class="stat"><b>${digits(ksaCourses.length)}</b><span>كورس وبرنامج</span></div>
        <div class="stat"><b>${digits(cities.length)}</b><span>مدن</span></div>
      </div>
      <h2>جهات حكومية ومبادرات</h2>
      <p class="muted">دي مش شركات تدريب، دي الجهات اللي بتمنح الترخيص أو بتدعم التدريب أو بتدير برامج تأهيل كبرى.</p>
      <div class="list">${gov.map(card).join('')}</div>
      <h2>التدريب المنتهي بالتوظيف</h2>
      <p class="muted">برامج بتجمع التدريب مع فرصة عمل أو مكافأة أثناء التدريب. دي أهم حاجة للمتدرب اللي عايز يشتغل بعد الكورس.</p>
      <div class="list">${emp.map(x=>`<a class="card jobcard" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
        <div class="jobtop"><h3>${esc(ar(x.title))}</h3><span class="when">${x.duration?esc(ar(x.duration)):''}</span></div>
        <div class="co">${esc(ar(x.company.name))}</div></a>`).join('') || '<div class="empty">مفيش برامج منشورة في الجزء ده لسه.</div>'}</div>
      <h2>جهات التدريب والاستشارات</h2>
      <div class="list">${priv.map(card).join('')}</div>
      <h2>كورسات مرتبطة بسوق العمل السعودي</h2>
      ${jobFields.map(f=>{
        const list = ksaCourses.filter(x=>x.field===f);
        if(!list.length) return '';
        return `<h3 class="prov">${FIELD[f].name} <span class="muted">— ${digits(list.length)} كورس</span></h3>
        <div class="list">${list.slice(0,8).map(x=>`<a class="card jobcard" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
          <div class="jobtop"><h3>${esc(ar(x.title))}</h3><span class="when">${x.price?esc(priceText(x)):''}</span></div>
          <div class="co">${esc(ar(x.company.name))}</div></a>`).join('')}</div>`;
      }).join('')}
      <div class="card"><h2>قبل ما تدفع</h2>
        <ul class="svc">
          <li>الأسعار والمدة بتظهر بس لو الجهة ناشرتها على موقعها، وغير كده مكتوب «غير معلن».</li>
          <li>الاعتماد مهم: شهادة معتمدة من المؤسسة العامة للتدريب التقني والمهني غير شهادة مركز خاص.</li>
          <li>برامج «التدريب المنتهي بالتوظيف» بتختلف شروطها، واتأكد من الجهة نفسها قبل التسجيل.</li>
        </ul>
      </div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`});
}


// ===== كتالوج الجهة =====
function catalogPage(c){
  const rows = c.courses.map((x,i)=>`<tr>
    <td>${digits(i+1)}</td>
    <td><a href="/wazeefa/training/courses/${x.slug}/">${esc(ar(x.title))}</a></td>
    <td>${esc(durText(x))}</td>
    <td>${esc(delText(x))}</td>
    <td>${esc(priceText(x))}</td>
    <td>${x.accred? esc(ar(ACCRED[x.accred].name)) : (x.accreditation? esc(ar(x.accreditation)) : 'غير معلن')}</td>
    <td>${x.dates&&x.dates.length? esc(ar(x.dates.join(' · '))) : '—'}</td>
  </tr>`).join('');
  return page({file:`training/companies/${c.slug}/catalog/index.html`,
    title:`كتالوج كورسات ${c.name} — ${c.country} | وظيفة`,
    desc:`كل كورسات ${c.name} المنشورة على موقعها الرسمي في صفحة واحدة: المدة وطريقة الدراسة والسعر والاعتماد.`,
    canonical:`${BASE}/training/companies/${c.slug}/catalog/`,
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / <a href="/wazeefa/training/companies/">شركات التدريب</a> / <a href="/wazeefa/training/companies/${c.slug}/">${esc(ar(c.name))}</a> / الكتالوج</p>
      <h1>كتالوج كورسات ${esc(ar(c.name))}</h1>
      <p class="muted">${esc(ar(c.type))}${c.city? ' · '+esc(ar(c.city)):''} · ${esc(ar(c.country))} · ${digits(c.courses.length)} كورس</p>
      <div class="card">
        <table class="tbl">
          <thead><tr><th>#</th><th>الكورس</th><th>المدة</th><th>طريقة الدراسة</th><th>السعر</th><th>الاعتماد</th><th>الدفعة القادمة</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <div class="note"><b>المصدر</b>
        <ul class="svc">${(c.sources||[{label:'الموقع الرسمي',url:c.site}]).map(s2=>`<li><a href="${esc(s2.url)}" target="_blank" rel="noopener nofollow">${esc(ar(s2.label))}</a></li>`).join('')}</ul>
        <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
      </div>
      <p class="src"><a href="/wazeefa/training/companies/${c.slug}/">رجوع لصفحة الجهة</a></p>
    </div>`});
}

// ===== الدفعات القادمة =====
function datesPage(){
  const list = allCourses.filter(x=>x.dates && x.dates.length);
  return page({file:'training/dates/index.html',
    title:'الدفعات القادمة في كورسات التدريب | وظيفة',
    desc:'الكورسات اللي جهاتها ناشرة مواعيد دفعات قادمة، بتاريخ البدء والمكان والسعر.',
    canonical: BASE + '/training/dates/',
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / الدفعات القادمة</p>
      <h1>الدفعات القادمة</h1>
      <p class="pre">المواعيد هنا بس للكورسات اللي جهتها ناشرة تاريخ دفعة قادمة على موقعها. الجهات اللي مش بتنشر مواعيد مش بنحط مواعيد من عندنا.</p>
      <div class="stats"><div class="stat"><b>${digits(list.length)}</b><span>كورس بموعد معلن</span></div>
      <div class="stat"><b>${digits([...new Set(list.map(x=>x.company.slug))].length)}</b><span>جهة</span></div></div>
      <div class="list">${list.map(x=>`<a class="card jobcard" href="/wazeefa/training/courses/${x.slug}/" style="display:block;color:inherit">
        <div class="jobtop"><h3>${esc(ar(x.title))}</h3><span class="badge ok">${esc(ar(x.dates.join(' · ')))}</span></div>
        <div class="co">${esc(ar(x.company.name))}${x.company.city? ' · '+esc(ar(x.company.city)):''}</div>
        <div class="tags">${x.price?`<span class="badge">${esc(priceText(x))}</span>`:''}${x.delivery?`<span class="badge">${esc(ar(x.delivery))}</span>`:''}</div>
      </a>`).join('') || '<div class="empty">مفيش دفعات معلنة حاليًا.</div>'}</div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`});
}

// ===== المنهجية =====

function methodology(){
  const srcs = [];
  for (const c of DATA.companies) for (const s of (c.sources||[{label:'الموقع الرسمي',url:c.site}])) srcs.push({name:c.name, ...s});
  return page({file:'training/methodology/index.html',
    title:'المصادر والمراجعة — دليل التدريب | وظيفة',
    desc:'إزاي بنجمع بيانات شركات التدريب والكورسات: مصادر رسمية فقط، بدون نقل من أدلة تانية، وتاريخ تحديث لكل صفحة.',
    canonical: BASE + '/training/methodology/',
    body:`<div class="wrap">
      <p class="muted"><a href="/wazeefa/">الرئيسية</a> / <a href="/wazeefa/training/">التدريب والاستشارات</a> / المصادر والمراجعة</p>
      <h1>المصادر والمراجعة</h1>
      <div class="card"><h2>مصدر واحد: الجهة نفسها</h2>
        <p class="pre">كل شركة وكل كورس في القسم ده مصدره موقع الجهة الرسمي أو موقع جهة الاعتماد. مفيش نقل من أدلة تانية ولا من مواقع وسيطة، ومفيش بيانات بتتجمع من مواقع التوظيف المنافسة.</p></div>
      <div class="card"><h2>إيه اللي بننشره</h2>
        <ul class="svc">
          <li>اسم الجهة ونوعها (شركة، معهد، أكاديمية، جهة حكومية).</li>
          <li>المدينة والدولة زي ما هما مكتوبين عندها.</li>
          <li>العنوان وأرقام التواصل والبريد — المنشورة على موقعها هي بس. لو مش منشورة، بنسيبها فاضية.</li>
          <li>الكورس: المدة وطريقة الدراسة والسعر وجهة الاعتماد لو معلنين. ولو مش معلنين بنكتب «غير معلن على الموقع».</li>
        </ul></div>
      <div class="card"><h2>إيه اللي مش بننشره</h2>
        <ul class="svc">
          <li>أي رقم أو عنوان مش منشور رسميًا، حتى لو متداول في مكان تاني.</li>
          <li>أسعار أو مواعيد منقولة من إعلان أو وسيط.</li>
          <li>شركة محتواها على موقعها قليل أو صفحة فاضية — منعملش صفحة عشان نكمّل عدد.</li>
        </ul></div>
      <div class="card"><h2>التحديث والتصحيح</h2>
        <p class="pre">كل صفحة عليها تاريخ آخر تحديث. لو لقيت رقم اتغير أو كورس اتوقف أو سعر مختلف، ابعت لنا على <a href="mailto:ahmedhr.business@gmail.com">ahmedhr.business@gmail.com</a> ولينك الصفحة عند الجهة، ونصحّحها في أقرب تحديث.</p></div>
      <div class="card"><h2>الجهات اللي بنعتمد عليها في القسم</h2>
        <ul class="svc">${srcs.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener nofollow">${esc(ar(s.name))}</a> <span class="muted">— ${esc(ar(s.label))}</span></li>`).join('')}</ul>
      </div>
      <p class="src">آخر تحديث: ${fmtDate(UPDATED)}</p>
    </div>`
  });
}

// ===== التنفيذ =====
const files = [];
files.push(hub());
files.push(companiesIndex());
files.push(coursesIndex());
files.push(methodology());
files.push(saudiPage());
files.push(datesPage());
files.push(keywordsIndex());
for (const k of KEYWORDS) { const f = keywordPage(k); if (f) files.push(f); }
files.push(accreditationIndex());
for (const k of Object.keys(ACCRED)) files.push(accreditationPage(k));
for (const c of DATA.companies) { files.push(companyPage(c)); if (c.courses.length) files.push(catalogPage(c)); }
for (const x of allCourses) files.push(coursePage(x));

// خريطة الموقع: إضافة الروابط الجديدة فقط
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const urls = ['/training/companies/','/training/courses/','/training/methodology/','/training/accreditation/','/training/saudi/','/training/keywords/','/training/dates/']
  .concat(DATA.companies.map(c => '/training/companies/' + c.slug + '/'))
  .concat(allCourses.map(x => '/training/courses/' + x.slug + '/'))
  .concat(Object.keys(ACCRED).map(k => '/training/accreditation/' + k + '/'))
  .concat(KEYWORDS.map(k => '/training/keywords/' + k.slug + '/'))
  .concat(DATA.companies.filter(c=>c.courses.length).map(c => '/training/companies/' + c.slug + '/catalog/'));
let added = 0;
const parts = urls.map(u => {
  const loc = BASE + u;
  if (sm.includes('<loc>' + loc + '</loc>')) return '';
  added++;
  return `<url><loc>${loc}</loc><lastmod>${UPDATED}</lastmod></url>\n`;
}).join('');
if (added) { sm = sm.replace('</urlset>', parts + '</urlset>'); fs.writeFileSync(smPath, sm); }

console.log('companies:', DATA.companies.length, 'courses:', allCourses.length, 'pages:', files.length, 'sitemap added:', added);
