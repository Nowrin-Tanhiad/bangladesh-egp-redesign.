import { tenders, offices, categories, awards, seedBids, official, demoDate } from './data.js';

import { publicStory } from './story.js';
import { createStoryMotion } from './film.js';
import { fillRegistrationSample, registrationPage, validateRegistration } from './registration.js?v=registration-examples';
import { serviceGroups, milestones, modules } from './services.js';

const app = document.querySelector('#app');
const dialog = document.querySelector('#signin');
const feedback = document.querySelector('#feedback');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const key = 'egp-demo-v1';
const defaults = {lang:'en', signed:false, enlistments:[], contractChecks:[], saved:['270063'], bids:structuredClone(seedBids)};
function readState() {
  try { return {...defaults, ...JSON.parse(localStorage.getItem(key) || '{}')}; }
  catch { return structuredClone(defaults); }
}
let state = readState();
let filter = {q:'', category:'', status:'', office:'', sort:'soon'};
let awardQuery = '';
const moduleFilters = {};
let toastTimer, lastTrigger;
let pendingRoute = '';
let bidInput = null;
let review = false;
let receipt = '';
let route = '';

const t = (en, bn) => state.lang === 'bn' ? bn : en;
const tr = pair => t(...pair);
const l = value => new Intl.NumberFormat(state.lang).format(value);
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const banglaDigits = value => value.replace(/[০-৯]/g, digit => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
const normalize = value => banglaDigits(value.trim().toLocaleLowerCase());
const findTender = id => tenders.find(tender => tender.id === id);
const href = path => '#/' + path;
const locale = () => state.lang === 'bn' ? 'bn-BD' : 'en-GB';
const date = (value, withTime = false) => new Intl.DateTimeFormat(locale(), {
  timeZone:'Asia/Dhaka', day:'numeric', month:'short', year:'numeric',
  ...(withTime ? {hour:'numeric', minute:'2-digit', hour12:true} : {}),
}).format(new Date(value));
const timeLabel = () => t('Bangladesh time (UTC+6)', 'বাংলাদেশ সময় (ইউটিসি+৬)');
const deadline = value => `${date(value, true)} <span class="time-label">${timeLabel()}</span>`;
const money = amount => `BDT ${l(Number(amount))}`;
const statusName = status => tr({
  open:['Open','উন্মুক্ত'], closed:['Closed','বন্ধ'],
  draft:['Draft','খসড়া'], submitted:['Submitted','জমা হয়েছে'],
}[status]);
const pill = status => `<span class="status ${status}">${statusName(status)}</span>`;
const sample = () => t('Demo data', 'নমুনা তথ্য');
const mark = () => `<img class="mark" src="./assets/bppa-egp-logo.jpg" alt="" width="1170" height="505">`;

const paths = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back:'<path d="M20 12H5m6 6-6-6 6-6"/>',
  diagonal:'<path d="M6 18 18 6M8 6h10v10"/>',
  search:'<circle cx="10.7" cy="10.7" r="6.2"/><path d="m15.5 15.5 4.5 4.5"/>',
  bookmark:'<path d="M6 4h12v16l-6-4-6 4z"/>',
  file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  calendar:'<rect x="4" y="6" width="16" height="15" rx="2"/><path d="M8 3v6m8-6v6M4 11h16m-11 5h2m2 0h2"/>',
  inbox:'<path d="M4 5h16v14H4zM4 7l8 6 8-6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  pause:'<path d="M9 5v14m6-14v14"/>',
  down:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
  pin:'<path d="M18 9c0 4-6 9-6 9s-6-5-6-9a6 6 0 1 1 12 0Z"/><circle cx="12" cy="9" r="2"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  logout:'<path d="M9 4H4v16h5m4-13 5 5-5 5m-5-5h11"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
  building:'<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-4h6v4M9 10h.01M15 10h.01M9 13h.01M15 13h.01"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01"/>',
};
const icon = name => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const action = (name, label, cls='button', extra='') => `<button type="button" class="${cls}" data-action="${name}" ${extra}>${label}</button>`;
const link = (to, label, cls='') => `<a class="${cls}" href="${href(to)}">${label}</a>`;

const navText = {
  tenders:['Browse tenders','দরপত্র খুঁজুন'], awards:['Contract awards','চুক্তি প্রদান'],
  registration:['Supplier registration','সরবরাহকারী নিবন্ধন'], help:['Help','সহায়তা'],
  dashboard:['Overview','সংক্ষিপ্ত চিত্র'], saved:['Saved tenders','সংরক্ষিত দরপত্র'],
  bids:['My bids','আমার দাখিল'], messages:['Messages','বার্তা'],
};
const nav = name => tr(navText[name]);
function brand() {
  return link('', `${mark()}<span><strong>${t('Bangladesh National <span class="brand-egp">e-GP</span>','বাংলাদেশ জাতীয় <span class="brand-egp">ই-জিপি</span>')}</strong><small>${t('Competition prototype', 'প্রতিযোগিতার প্রোটোটাইপ')}</small></span>`, 'brand');
}
function langButton() {
  return action('language', `${icon('globe')}<span lang="${t('bn','en')}">${t('বাংলা','English')}</span>`, 'language', 'data-focus="language"');
}
const publicSections = new Set(['need','about','story','bid-stage','award-stage']);
const privateRoutes = new Set(['contract-management','tenders','tender','awards','dashboard','saved','bids','messages','bid','workspace-help']);
const returningTendererLabel = () => t('Sign in as a returning tenderer','নিবন্ধিত দরদাতা হিসেবে সাইন ইন করুন');
const firstTimeSupplierLabel = () => t('First-time supplier demo','প্রথমবারের সরবরাহকারী ডেমো');
const firstTimeTendererLabel = () => t('First-time tenderer demo','প্রথমবারের দরদাতা ডেমো');
function registrationLink(destination, kind) {
  return 'registration?'+new URLSearchParams({next:destination, kind});
}
function registrationDestination() {
  const target=new URLSearchParams(location.hash.split('?')[1]).get('next') || '';
  const [name,id,extra]=target.split('/');
  if (extra!==undefined || !privateRoutes.has(name)) return 'dashboard';
  if (name==='tender' || name==='bid') return id && findTender(id) ? target : 'dashboard';
  return id===undefined ? name : 'dashboard';
}
const storyMotion = createStoryMotion(motion);
function header(story = false) {
  const labels = [['about',t('About e-GP','ই-জিপি সম্পর্কে')],['story',t('How it works','কীভাবে কাজ করে')],['help',t('Contact & help','যোগাযোগ ও সহায়তা')]];
  const links=labels.map(([name,label])=>`<a href="${href(name)}" ${route===name?'aria-current="location"':''}>${label}</a>`).join('');
  return `<header class="header ${story?'story-header':''}"><div class="container header-inner">
    ${brand()}
    <nav class="public-nav" aria-label="${t('Public navigation','সবার জন্য নেভিগেশন')}">${links}</nav>
    <div class="header-tools">${langButton()}
      ${action('signin',t('Sign in','সাইন ইন')+icon('arrow'),'button nav-button')}
      ${action('menu',icon('menu'),'icon-button mobile-menu',`aria-label="${t('Menu','মেনু')}" aria-expanded="false" aria-controls="public-menu"`)}
    </div></div><nav class="container mobile-links" id="public-menu" hidden aria-label="${t('Public navigation','সবার জন্য নেভিগেশন')}">${links}</nav>
  </header>`;
}
function footer(story = false) {
  const motionControl = story ? action('motion', `${icon('pause')} <span>${t('Pause ambient motion','দৃশ্যের চলাচল থামান')}</span>`, 'motion-button', 'aria-pressed="false"') : '';
  return `<footer class="footer"><div class="container footer-inner">${brand()}<div class="footer-tools">${link('help',t('Contact & help','যোগাযোগ ও সহায়তা'))}${motionControl}</div></div></footer>`;
}
function home() {
  return `<div class="public-story">${header(true)}<main id="main" tabindex="-1">
    ${publicStory({t,icon,link,action})}</main>${footer(true)}</div>`;
}
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); return true; }
  catch {
    state = readState();
    say(t('Browser storage is unavailable. Your change could not be saved.','ব্রাউজারের সংরক্ষণ সুবিধা পাওয়া যাচ্ছে না। পরিবর্তনটি সংরক্ষণ করা যায়নি।'));
    return false;
  }
}
function say(message, visual = true) {
  clearTimeout(toastTimer);
  feedback.textContent = message;
  feedback.classList.toggle('shown',visual);
  toastTimer = setTimeout(() => { feedback.classList.remove('shown'); feedback.textContent=''; }, 3300);
}
function description(title, text, extras='') {
  return `<section class="page-intro"><div class="container"><p class="kicker"><i></i>${sample()}</p><h1>${title}</h1><p>${text}</p>${extras}</div>${workspaceSceneImage()}</section>`;
}
const wrap = content => state.signed && (privateRoutes.has(route.split('/')[0]) || Object.hasOwn(modules,route))
  ? workspace(content, 'work-main--records')
  : `${header()}<main id="main" tabindex="-1">${content}</main>${footer()}`;
const empty = (title, desc, next='') => `<div class="empty"><span class="tile-icon">${icon('search')}</span><h3>${title}</h3><p>${desc}</p>${next}</div>`;
function select(name,label,options,value) {
  return `<label><span id="filter-${name}">${label}</span><select name="${name}" aria-labelledby="filter-${name}">${options.map(([id,text])=>`<option value="${id}" ${value===id?'selected':''}>${text}</option>`).join('')}</select></label>`;
}
function saveButton(item) {
  const saved = state.signed && state.saved.includes(item.id);
  const label = saved ? t('Unsave tender','দরপত্র সরান') : t('Save tender','দরপত্র সংরক্ষণ করুন');
  return action('bookmark', icon('bookmark'), 'icon-button bookmark', `data-id="${item.id}" data-focus="save-${item.id}" aria-label="${label}" title="${label}" aria-pressed="${saved}"`);
}
function matches(item, query) {
  return [item.id,...item.title,...item.scope,...offices[item.office],...categories[item.category]].some(value => normalize(value).includes(normalize(query)));
}
function catalogue() {
  return wrap(`${description(nav('tenders'),t('Search the sample tender notices by keyword or Tender ID.','কীওয়ার্ড বা দরপত্র আইডি দিয়ে নমুনা দরপত্রের বিজ্ঞপ্তি খুঁজুন।'))}
    <section class="container working"><form id="tender-filter" class="filter-panel">
      <div class="search-line"><label>${t('Keyword or Tender ID','কীওয়ার্ড বা দরপত্র আইডি')}<div class="search-field">${icon('search')}<input name="q" value="${escape(filter.q)}" placeholder="${t('Try computers or 270041','যেমন কম্পিউটার বা ২৭০০৪১')}"></div></label><button class="button primary" type="submit">${t('Search','খুঁজুন')}</button></div>
      <div class="filter-fields">
        ${select('category',t('Category','ধরন'),[['',t('All categories','সব ধরন')],...Object.entries(categories).map(([id,label])=>[id,tr(label)])],filter.category)}
        ${select('status',t('Status','অবস্থা'),[['',t('All statuses','সব অবস্থা')],...['open','closed'].map(id=>[id,statusName(id)])],filter.status)}
        ${select('office',t('Issuing organization','প্রকাশকারী সংস্থা'),[['',t('All organizations','সব সংস্থা')],...Object.entries(offices).map(([id,label])=>[id,tr(label)])],filter.office)}
        ${select('sort',t('Sort by','সাজানোর ক্রম'),[['soon',t('Closing soonest','আগে বন্ধ হবে')],['late',t('Latest closing','পরে বন্ধ হবে')],['id',t('Tender ID','দরপত্র আইডি')]],filter.sort)}
        ${action('reset',t('Reset','রিসেট করুন'),'button outline','data-focus="reset"')}
      </div></form><div id="tender-results">${tenderResults()}</div></section>`);
}
function tenderResults() {
  const results = tenders.filter(item => matches(item,filter.q) && (!filter.category || item.category===filter.category) && (!filter.status || item.status===filter.status) && (!filter.office || item.office===filter.office));
  results.sort((a,b) => filter.sort==='id' ? a.id.localeCompare(b.id) : (filter.sort==='late'?-1:1) * a.date.localeCompare(b.date));
  return `<p class="results-label" role="status">${t('Matching tenders','মিলেছে')} <strong>${l(results.length)}</strong></p>
  ${results.length ? `<div class="record-grid">${results.map(tenderCard).join('')}</div>` : empty(t('No tenders found','কোনো দরপত্র পাওয়া যায়নি'),t('Try a shorter keyword or clear the filters.','ছোট কীওয়ার্ড দিয়ে চেষ্টা করুন বা ফিল্টার মুছুন।'),action('reset',t('Clear filters','ফিল্টার মুছুন'),'button outline'))}`;
}
const tenderPath = id => (state.signed ? 'tender/' : 'public-tender/')+id;
function tenderCard(item) {
  return `<article class="record"><div class="row-between"><div class="meta">${t('Tender','দরপত্র')} ${item.id} <span>·</span> ${tr(categories[item.category])}</div>${state.signed?saveButton(item):''}</div>
  <h2>${link(tenderPath(item.id),tr(item.title))}</h2><p>${tr(offices[item.office])}</p>
  <div class="record-bottom">${pill(item.status)}<span>${icon('calendar')} ${deadline(item.date)}</span></div></article>`;
}
function sampleFile(item, type) {
  const text = tr(item.title);
  const lines = type==='spec' ? [text,tr(item.scope)] : type==='offer' ?
    [text,t('Fictional supplier compliance statement. Specifications reviewed and sample delivery included.','কাল্পনিক সরবরাহকারীর সম্মতি বিবৃতি। কারিগরি চাহিদা পর্যালোচনা এবং নমুনা সরবরাহ অন্তর্ভুক্ত।')] :
    [text,tr(offices[item.office]),date(item.date,true),timeLabel(),tr(item.scope)];
  const url = 'data:text/plain;charset=utf-8,'+encodeURIComponent([sample(),...lines].join('\n'));
  const label = type==='spec' ? t('Sample specifications','নমুনা কারিগরি চাহিদা') : type==='offer' ? t('Download sample compliance statement','নমুনা সম্মতি বিবৃতি ডাউনলোড করুন') : t('Sample tender notice','নমুনা দরপত্র বিজ্ঞপ্তি');
  return `<a class="document" href="${url}" download="demo-${item.id}-${type}.txt">${icon('file')}<span>${label}<small>TXT</small></span>${icon('download')}</a>`;
}
function detail(item) {
  const bid = state.signed && state.bids[item.id];
  const bidLabel = bid?.status==='submitted' ? t('View submitted bid','দাখিল করা প্রস্তাব দেখুন') : bid ? t('Continue draft','খসড়া চালিয়ে যান') : t('Start demo bid','নমুনা দর দাখিল শুরু করুন');
  return wrap(`${description(tr(item.title),tr(offices[item.office]),`<div class="detail-meta">${pill(item.status)} <span>${t('Tender ID','দরপত্র আইডি')} ${item.id} · ${tr(categories[item.category])}</span></div>`)}
  <section class="container working"><div class="backline">${link(state.signed?'tenders':'public-tenders',icon('back')+' '+nav('tenders'),'text-link')}</div>
  <div class="detail-grid"><div class="panel"><h2>${t('Scope and requirements','কাজের পরিধি ও শর্ত')}</h2><p>${tr(item.scope)}</p>
  <ul><li>${t('Describe how your offer meets the specifications.','আপনার প্রস্তাব কীভাবে কারিগরি চাহিদা পূরণ করে তা জানান।')}</li><li>${t('Provide a total price in BDT and a delivery period.','বিডিটিতে মোট দর ও সরবরাহের সময় দিন।')}</li><li>${t('Use the provided sample compliance statement for the demo.','ডেমোর জন্য দেওয়া নমুনা সম্মতি বিবৃতি ব্যবহার করুন।')}</li></ul>
  <h2>${t('Tender documents','দরপত্রের নথি')}</h2>${sampleFile(item,'notice')}${sampleFile(item,'spec')}</div>
  <aside class="panel tender-aside"><h2>${t('Tender summary','দরপত্রের সারসংক্ষেপ')}</h2><dl><dt>${t('Procuring entity','ক্রয়কারী সংস্থা')}</dt><dd>${tr(offices[item.office])}</dd><dt>${t('Submission deadline','জমাদানের শেষ সময়')}</dt><dd>${deadline(item.date)}</dd></dl>
  <div class="button-row">${state.signed
    ? (item.status==='open' || bid?.status==='submitted' ? action('bid',bidLabel+icon('arrow'),'button primary',`data-id="${item.id}"`) : `<p>${t('This tender has closed.','এই দরপত্র বন্ধ হয়েছে।')}</p>`)+saveButton(item)
    : item.status==='open'?link('tender/'+item.id,t('Sign in to respond','প্রস্তাব দিতে সাইন ইন করুন'),'button primary'):''}</div></aside>
  </div></section>`);
}

const workNav = [['dashboard','grid'],['tenders','search'],['saved','bookmark'],['bids','file'],['messages','inbox']];
const workResources = [['awards','building'],['workspace-help','help']];
const workspaceScenes = {
  tenders:'workspace-tenders.webp', saved:'workspace-saved.webp', bids:'workspace-bids.webp',
  tender:'pump-workshop.jpg', bid:'engineering-desk.jpg', messages:'publication-desk.webp',
  awards:'pump-installation.jpg', plans:'courtyard.jpg', experience:'coupling-test.webp',
  debarred:'office.jpg', reports:'jamuna.jpg', enlistment:'supplier.jpg',
  announcements:'jamuna-phone.jpg', 'contract-management':'workspace-river-photo.webp',
  'workspace-help':'courtyard-phone.jpg',
};
const workspaceBackdrops = {
  tenders:'workspace-market.jpg', tender:'workspace-market.jpg', plans:'workspace-market.jpg',
  saved:'workspace-pottery.jpg', enlistment:'workspace-pottery.jpg', debarred:'workspace-pottery.jpg',
  bids:'workspace-loom.jpg', bid:'workspace-loom.jpg', awards:'workspace-loom.jpg',
  'contract-management':'coupling-test.webp', messages:'workspace-jute.jpg',
  announcements:'office.jpg', reports:'workspace-pottery.jpg',
};
function workspaceSceneImage() {
  const scene = workspaceScenes[route.split('/')[0]];
  return state.signed && scene ? `<img class="work-scene-art" src="./assets/${scene}" alt="" fetchpriority="high">` : '';
}
function workspaceProfile() {
  return `<div class="workspace-profile"><span class="profile-initials" aria-hidden="true">${t('PT','পট')}</span>
    <span><strong>${t('Padma Tech','পদ্মা টেক')}</strong><small>${t('Sample supplier','নমুনা সরবরাহকারী')}</small></span></div>`;
}
function workspace(content, mainClass = '') {
  const page = route.split('/')[0];
  const active = ({tender:'tenders',bid:'bids'})[page] || page;
  const scene = workspaceScenes[page];
  const backdrop = workspaceBackdrops[page] || scene;
  const sceneAttributes = scene ? `data-scene="${page}" style="--workspace-photo:url('./assets/${backdrop}')"` : '';
  const workspaceLinks = entries => entries.map(([name,img])=>`<a href="${href(name)}" ${active===name?'aria-current="page"':''}>${icon(img)} <span>${nav(name.replace('workspace-',''))}</span></a>`).join('');
  const menu = workspaceLinks(workNav);
  const resources = workspaceLinks(workResources);
  return `<div class="workspace"><aside class="sidebar">${brand()}<p class="sidebar-label">${t('SUPPLIER WORKSPACE','সরবরাহকারীর কর্মক্ষেত্র')}</p>
  <nav class="work-nav" aria-label="${t('Supplier navigation','সরবরাহকারীর নেভিগেশন')}">${menu}</nav>
  <p class="sidebar-label resources-label">${t('RESOURCES','তথ্যসূত্র')}</p>
  <nav class="work-nav" aria-label="${t('Workspace resources','কর্মক্ষেত্রের তথ্যসূত্র')}">${resources}</nav>
  ${workspaceProfile()}
  <div class="sidebar-bottom">${link('',icon('diagonal')+' '+t('Public portal','সবার জন্য পোর্টাল'))}</div></aside>
  <div class="workspace-body"><header class="work-header"><div class="work-header-left">${brand()}<span class="work-title">${t('Bangladesh National e-GP','বাংলাদেশ জাতীয় ই-জিপি')}</span></div><div class="work-user">${langButton()}<span class="work-badge"><i></i>${t('Sample account · Padma Tech','নমুনা অ্যাকাউন্ট · পদ্মা টেক')}</span>${action('signout',icon('logout')+' '+t('Log out','লগ আউট'),'button work-logout')}</div></header>
  <nav class="work-mobile" aria-label="${t('Supplier navigation','সরবরাহকারীর নেভিগেশন')}">${menu}</nav>
  <nav class="work-mobile work-mobile-resources" aria-label="${t('Workspace resources','কর্মক্ষেত্রের তথ্যসূত্র')}">${workspaceLinks(workResources.slice(0,3))}</nav>
  <main class="work-main ${mainClass}" ${sceneAttributes} id="main" tabindex="-1">${content}</main>
  <div class="mobile-account">${link('',t('Public portal','সবার জন্য পোর্টাল'))}${workspaceProfile()}</div>
  </div></div>`;
}
function tenderRow(item) {
  return `<div class="list-row"><span class="tile-icon">${icon('calendar')}</span><div><h3>${link('tender/'+item.id,tr(item.title))}</h3><p>${tr(offices[item.office])} · ${item.id}</p></div><div class="list-end">${deadline(item.date)}</div></div>`;
}
function bidRow([id,entry]) {
  const item = findTender(id);
  return `<div class="list-row"><span class="tile-icon">${icon('file')}</span><div><h3>${link('bid/'+id,tr(item.title))}</h3><p>${t('Tender','দরপত্র')} ${id} ${entry.amount?' · '+money(entry.amount):''}</p></div>${pill(entry.status)}</div>`;
}
function dashboard() {
  const entries = Object.entries(state.bids).filter(([id])=>findTender(id)).reverse();
  const openDrafts = entries.filter(([id,entry])=>entry.status==='draft' && findTender(id).status==='open');
  openDrafts.sort(([a],[b])=>findTender(a).date.localeCompare(findTender(b).date));
  const deadlineList = tenders.filter(item=>item.status==='open').sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
  const next = deadlineList[0];
  const draft = openDrafts[0] && findTender(openDrafts[0][0]);
  const submitted = entries.find(([,entry])=>entry.submittedAt);
  const savedTenders = state.saved.map(findTender).filter(Boolean);
  return workspace(`<section class="supplier-welcome" aria-labelledby="workspace-heading">
    <img class="welcome-art" src="./assets/workspace-river-photo.webp" alt="" width="1536" height="1024" fetchpriority="high">
    <div class="welcome-content">
      <p class="welcome-label"><i></i> ${t('BANGLADESH NATIONAL e-GP','বাংলাদেশ জাতীয় ই-জিপি')}</p>
      <h1 id="workspace-heading">${t('Supplier workspace','সরবরাহকারীর কর্মক্ষেত্র')}</h1>
      ${next?`<div class="welcome-deadline">${icon('calendar')}<div><small>${t('Next open deadline','নিকটতম উন্মুক্ত সময়সীমা')}</small><strong>${link('tender/'+next.id,tr(next.title))}</strong><span>${deadline(next.date)}</span></div></div>`:''}
      ${draft?link('bid/'+draft.id,t('Continue draft','খসড়া চালিয়ে যান')+icon('arrow'),'button workspace-primary'):link('tenders',t('Find a tender','দরপত্র খুঁজুন')+icon('arrow'),'button workspace-primary')}
    </div>
  </section>
  <section class="desk-announcements" aria-labelledby="announcements-heading">
    <div>${icon('inbox')} <h2 id="announcements-heading">${t('Announcements','ঘোষণা')}</h2></div>
    ${link('announcements',t('View announcements','ঘোষণা দেখুন')+icon('arrow'),'text-link')}
  </section>
  ${procurementTools()}
  <div class="desk-grid">
    <section class="panel activity desk-deadlines"><div class="panel-title"><div><h2>${t('Upcoming deadlines','আসন্ন সময়সীমা')}</h2><p>${t('Open sample notices · Bangladesh time','উন্মুক্ত নমুনা বিজ্ঞপ্তি · বাংলাদেশ সময়')}</p></div>${link('tenders',t('View tenders','দরপত্র দেখুন')+icon('arrow'),'text-link')}</div>
      ${deadlineList.map(tenderRow).join('')}</section>
    <section class="panel activity desk-bids"><div class="panel-title"><div><h2>${nav('bids')}</h2><p>${t('Drafts and recent submissions','খসড়া ও সাম্প্রতিক দাখিল')}</p></div>${link('bids',t('View all','সব দেখুন')+icon('arrow'),'text-link')}</div>
      ${entries.slice(0,3).map(bidRow).join('') || empty(t('No bids yet','এখনও দাখিল নেই'),t('Start a bid from any open notice.','যেকোনো উন্মুক্ত বিজ্ঞপ্তি থেকে শুরু করুন।'))}</section>
    <section class="panel desk-saved"><div class="panel-title"><div><h2>${nav('saved')}</h2><p>${t('Your watchlist','আপনার তালিকা')}</p></div>${link('saved',t('View saved tenders','সংরক্ষিত দরপত্র দেখুন')+icon('arrow'),'text-link')}</div>
      ${savedTenders.length?savedTenders.slice(0,2).map(item=>`<div class="list-row"><span class="tile-icon">${icon('bookmark')}</span><div><h3>${link('tender/'+item.id,tr(item.title))}</h3><p>${tr(offices[item.office])} · ${item.id}</p></div>${pill(item.status)}</div>`).join(''):`<p>${t('Save a notice to keep it here.','এখানে রাখতে একটি বিজ্ঞপ্তি সংরক্ষণ করুন।')}</p>`}</section>
    <section class="panel desk-message"><div class="panel-title"><div><h2>${nav('messages')}</h2><p>${t('Recent activity','সাম্প্রতিক কার্যক্রম')}</p></div>${link('messages',t('Open messages','বার্তা খুলুন')+icon('arrow'),'text-link')}</div>
      <div class="list-row"><span class="tile-icon">${icon('inbox')}</span><div><h3>${submitted?link('bid/'+submitted[0],t('Demo bid received','নমুনা দাখিল গৃহীত হয়েছে')):t('Welcome to your supplier workspace','সরবরাহকারীর কর্মক্ষেত্রে স্বাগতম')}</h3><p>${submitted?tr(findTender(submitted[0]).title):t('Browse tenders or reopen the sample draft.','দরপত্র খুঁজুন বা নমুনা খসড়া খুলুন।')}</p></div></div></section>
  </div>
`,'work-main--overview');
}
function workList(name) {
  let contents;
  if (name==='saved') {
    const saved = state.saved.map(findTender).filter(Boolean);
    contents = saved.length ? `<div class="record-grid">${saved.map(tenderCard).join('')}</div>` :
      empty(t('No saved tenders','সংরক্ষিত দরপত্র নেই'),t('Save a notice so you can come back to it here.','পরে এখানে দেখতে একটি বিজ্ঞপ্তি সংরক্ষণ করুন।'),link('tenders',nav('tenders'),'button primary'));
  } else if (name==='bids') {
    const entries = Object.entries(state.bids).filter(([id])=>findTender(id)).reverse();
    contents = entries.length ? `<div class="panel">${entries.map(bidRow).join('')}</div>` :
      empty(t('No bids yet','এখনও দাখিল নেই'),t('Open a tender to create your first draft.','প্রথম খসড়া তৈরি করতে একটি উন্মুক্ত দরপত্র খুলুন।'),link('tenders',nav('tenders'),'button primary'));
  } else {
    const submitted = Object.entries(state.bids).filter(([id,bid])=>bid.submittedAt && findTender(id));
    contents = `<div class="panel"><div class="list-row"><span class="tile-icon">${icon('inbox')}</span><div><h3>${t('Welcome to the supplier demo','সরবরাহকারী ডেমোতে স্বাগতম')}</h3><p>${t('Browse opportunities or reopen the sample draft under My bids.','সুযোগ দেখুন অথবা আমার দাখিল থেকে নমুনা খসড়াটি খুলুন।')}</p></div></div>${submitted.map(([id,bid])=>`<div class="list-row"><span class="tile-icon">${icon('check')}</span><div><h3>${link('bid/'+id,t('Demo bid received','নমুনা দাখিল গৃহীত হয়েছে'))}</h3><p>${tr(findTender(id).title)} · ${date(bid.submittedAt,true)} (${timeLabel()})</p></div></div>`).join('')}</div>`;
  }
  const context = {
    saved:t('Keep promising opportunities in view while you review their requirements.','শর্তাবলি যাচাইয়ের সময় সম্ভাবনাময় দরপত্রগুলো এক জায়গায় রাখুন।'),
    bids:t('Pick up a draft where you left off, or check a submission.','খসড়া যেখানে রেখেছিলেন সেখান থেকে শুরু করুন বা দাখিলের অবস্থা দেখুন।'),
    messages:t('Read updates about your sample workspace activity.','আপনার নমুনা কর্মক্ষেত্রের কার্যক্রমের হালনাগাদ পড়ুন।'),
  };
  return workspace(`${description(nav(name),context[name])}${contents}`,'work-main--records');
}
const blankBid = () => ({amount:'',delivery:'',note:'',attachment:false,status:'draft'});
function bidPage(item) {
  const saved = state.bids[item.id];
  if (saved?.status==='submitted') {
    return workspace(`${description(receipt===item.id?t('Demo bid submitted','নমুনা দর জমা হয়েছে'):t('Submitted bid','দাখিল করা দর'),`${tr(item.title)} · ${t('Tender ID','দরপত্র আইডি')} ${item.id}`)}
      <section class="panel bid-panel"><div class="confirm-head"><span class="tile-icon">${icon('check')}</span><div><h2>${t('Submission confirmation','দাখিলের নিশ্চয়তা')}</h2><p>${t('Your bid is recorded in this prototype.','আপনার দর এই প্রোটোটাইপে রেকর্ড করা হয়েছে।')}</p></div></div>${bidSummary(saved)}
      <div class="button-row">${link('bids',nav('bids')+icon('arrow'),'button primary')}${link('tender/'+item.id,t('Tender notice','দরপত্র বিজ্ঞপ্তি'),'button outline')}</div></section>`);
  }
  if (item.status !== 'open') return workspace(empty(t('This tender has closed','এই দরপত্র বন্ধ হয়েছে'),t('Browse the catalogue for open notices.','উন্মুক্ত বিজ্ঞপ্তির জন্য তালিকা দেখুন।'),link('tenders',nav('tenders'),'button primary')));
  const entry = bidInput || saved || blankBid();
  return workspace(`${description(review?t('Review demo bid','নমুনা দাখিল পর্যালোচনা করুন'):t('Prepare a demo bid','নমুনা দর তৈরি করুন'),`${tr(item.title)} · ${t('Tender ID','দরপত্র আইডি')} ${item.id}`)}
  <div class="backline">${link('tender/'+item.id,icon('back')+t('Tender notice','দরপত্র বিজ্ঞপ্তি'),'text-link')}</div>
  <section class="panel bid-panel">${review ? `<h2>${t('Check your offer','প্রস্তাব যাচাই করুন')}</h2><p>${t('Submitting records this offer inside the demo.','জমা দিলে এই প্রস্তাব ডেমোর ভেতর রেকর্ড হবে।')}</p>${bidSummary(entry)}<div class="button-row">${action('submit-bid',t('Submit demo bid','নমুনা দর দাখিল করুন')+icon('check'),'button primary',`data-id="${item.id}"`)}${action('edit-bid',t('Edit details','তথ্য সম্পাদনা করুন'),'button outline')}</div>` : `
  <h2>${t('Offer details','প্রস্তাবের তথ্য')}</h2><p>${t('Use fictional values and the supplied sample file. Drafts are saved in this browser.','কাল্পনিক মান ও দেওয়া নমুনা ফাইল ব্যবহার করুন। খসড়া এই ব্রাউজারে সংরক্ষিত থাকবে।')}</p>
  <form id="bid-form" data-id="${item.id}" autocomplete="off" novalidate>
    <div class="form-columns">
      <label>${t('Total offer (BDT)','মোট দর (বিডিটি)')}<input name="amount" inputmode="decimal" maxlength="16" value="${escape(entry.amount)}" placeholder="${t('Example: 850000','যেমন: ৮৫০০০০')}" required aria-describedby="amount-error"><small id="amount-error" class="field-error"></small></label>
      <label>${t('Delivery period (days)','সরবরাহের সময় (দিন)')}<input name="delivery" inputmode="numeric" maxlength="5" value="${escape(entry.delivery)}" placeholder="${t('Example: 30','যেমন: ৩০')}" required aria-describedby="delivery-error"><small id="delivery-error" class="field-error"></small></label>
    </div>
    <label>${t('Offer notes (optional)','প্রস্তাবের মন্তব্য (ঐচ্ছিক)')}<textarea name="note" maxlength="400" rows="3" placeholder="${t('For example, include on-site setup.','যেমন: সরবরাহের স্থানে সেটআপ অন্তর্ভুক্ত।')}">${escape(entry.note)}</textarea></label>
    ${sampleFile(item,'offer')}
    <label class="check-row"><input type="checkbox" name="attachment" ${entry.attachment?'checked':''} required aria-describedby="attachment-error"> ${t('Attach the sample compliance statement','নমুনা সম্মতি বিবৃতি যুক্ত করুন')}</label><small id="attachment-error" class="field-error"></small>
    <div class="button-row"><button class="button primary" type="submit">${t('Review bid','দাখিল পর্যালোচনা করুন')}${icon('arrow')}</button>
    ${action('draft',t('Save draft','খসড়া সংরক্ষণ করুন'),'button outline')}</div>
  </form>`}</section>`);
}
function bidSummary(entry) {
  return `<dl class="summary-list"><dt>${t('Total offer','মোট দর')}</dt><dd>${money(entry.amount)}</dd><dt>${t('Delivery period','সরবরাহের সময়')}</dt><dd>${l(Number(entry.delivery))} ${t('days','দিন')}</dd><dt>${t('Attachment','সংযুক্তি')}</dt><dd>${t('Sample compliance statement','নমুনা সম্মতি বিবৃতি')}</dd>${entry.note?`<dt>${t('Notes','মন্তব্য')}</dt><dd>${escape(entry.note)}</dd>`:''}</dl>`;
}
function formBid(form) {
  const values = new FormData(form);
  return {amount:banglaDigits(values.get('amount').trim()),delivery:banglaDigits(values.get('delivery').trim()),note:values.get('note').trim(),attachment:values.has('attachment'),status:'draft'};
}
function checkBid(form, entry) {
  const errors = {
    amount: !/^[0-9]+(?:\.[0-9]{1,2})?$/.test(entry.amount) || Number(entry.amount)<=0
      ? t('Enter a positive amount in BDT with up to two decimal places.','বিডিটিতে ধনাত্মক পরিমাণ লিখুন। সর্বোচ্চ দুই দশমিক ঘর ব্যবহার করুন।') : '',
    delivery: !/^[0-9]+$/.test(entry.delivery) || Number(entry.delivery)<1 || Number(entry.delivery)>3650
      ? t('Enter a whole number from 1 to 3650.','১ থেকে ৩৬৫০-এর মধ্যে একটি পূর্ণসংখ্যা লিখুন।') : '',
    attachment: entry.attachment ? '' : t('Attach the supplied sample statement.','দেওয়া নমুনা বিবৃতিটি যুক্ত করুন।'),
  };
  for (const [field,error] of Object.entries(errors)) {
    form.elements[field].setAttribute('aria-invalid',String(Boolean(error)));
    document.getElementById(field+'-error').textContent=error;
  }
  const invalid = Object.keys(errors).find(field=>errors[field]);
  if (invalid) form.elements[invalid].focus();
  return !invalid;
}

function awardResults() {
  const rows = awards.filter(entry=>matches(findTender(entry.id),awardQuery) || entry.supplier.some(name=>normalize(name).includes(normalize(awardQuery))));
  return rows.length ? `<div class="record-grid">${rows.map(entry=>{
    const tender=findTender(entry.id);
    return `<article class="record"><p class="meta">${t('Tender','দরপত্র')} ${entry.id}</p><h2>${link(tenderPath(entry.id),tr(tender.title))}</h2><p>${tr(offices[tender.office])}</p><dl><dt>${t('Awarded supplier','চুক্তিপ্রাপ্ত সরবরাহকারী')}</dt><dd>${tr(entry.supplier)}</dd><dt>${t('Contract value','চুক্তিমূল্য')}</dt><dd>${money(entry.amount)}</dd><dt>${t('Award date','চুক্তি প্রদানের তারিখ')}</dt><dd>${date(entry.date)}</dd></dl></article>`;
  }).join('')}</div>` : empty(t('No matching awards','মিলে যাওয়া চুক্তি নেই'),t('Try another supplier name or Tender ID.','অন্য সরবরাহকারীর নাম বা দরপত্র আইডি দিয়ে চেষ্টা করুন।'),action('award-reset',t('Clear search','অনুসন্ধান মুছুন'),'button outline'));
}
function awardPage() {
  return wrap(`${description(nav('awards'),t('Explore fictional contract awards by supplier, tender title, or Tender ID.','সরবরাহকারীর নাম, দরপত্রের শিরোনাম বা আইডি দিয়ে কাল্পনিক চুক্তি খুঁজুন।'))}
    <section class="working container"><form class="filter-panel search-line" id="award-filter"><label>${t('Supplier, title or Tender ID','সরবরাহকারী, শিরোনাম বা দরপত্র আইডি')}<div class="search-field">${icon('search')}<input name="q" value="${escape(awardQuery)}"></div></label><button class="button primary">${t('Search','খুঁজুন')}</button></form><div id="award-results" class="award-results" aria-live="polite">${awardResults()}</div></section>`);
}
const external = (url,label) => `<a class="text-link" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon('diagonal')}<span class="sr-only"> (${t('opens in a new tab','নতুন ট্যাবে খুলবে')})</span></a>`;
function procurementTools() {
  const groups = serviceGroups.slice(0,2).map(group=>`<section class="tool-group"><h3>${tr(group.title)}</h3>
    <ul>${group.entries.map(([name,glyph,label,purpose])=>`<li>${link(name,
      `${icon(glyph)}<span><strong>${tr(label)}</strong><small>${tr(purpose)}</small></span>${icon('arrow')}`,
      'tool-tile')}</li>`).join('')}</ul></section>`).join('');
  return `<section class="procurement-tools"><h2>${t('Procurement tools','ক্রয় সেবা')}</h2><div class="tool-groups">${groups}</div></section>`;
}
const moduleTitle = name => serviceGroups.flatMap(group=>group.entries).find(entry=>entry[0]===name);
const moduleValue = value => Array.isArray(value) ? tr(value) : l(value);
function filteredModuleRows(name) {
  const {rows,groups}=modules[name];
  const {q='',group=''}=moduleFilters[name] || {};
  return rows.filter(row => (!group || row.group===group) && (!q ||
    [row.id,...row.title,...row.subtitle,...groups[row.group],...row.fields.flat(2).map(String)]
      .some(value=>normalize(value).includes(normalize(q)))));
}
function moduleReportDownload(rows) {
  const lines=[['Category','Tender notices','Open tenders','Contract awards'],
    ...rows.map(row=>[row.title[0],...row.fields.map(([,value])=>value)])];
  const data=encodeURIComponent(lines.map(line=>line.join(',')).join('\r\n'));
  return `<a class="button outline" href="data:text/csv;charset=utf-8,${data}" download="sample-procurement-report.csv">${icon('download')} ${t('Download summary (CSV)','সারাংশ ডাউনলোড করুন (সিএসভি)')}</a>`;
}
function moduleResults(name) {
  const rows=filteredModuleRows(name);
  const {groups}=modules[name];
  return `<p class="results-label" role="status">${t('Matching records','মিলেছে')} <strong>${l(rows.length)}</strong></p>
    ${name==='reports'&&rows.length?moduleReportDownload(rows):''}
    ${rows.length?`<div class="module-records">${rows.map(row=>`
      <details class="module-record" data-record="${row.id}">
        <summary><span><small>${row.id} · ${tr(groups[row.group])}</small><strong>${tr(row.title)}</strong><span>${tr(row.subtitle)}</span></span></summary>
        <div class="module-record-body">
          ${row.fields.length?`<dl>${row.fields.map(([label,value])=>`<div><dt>${tr(label)}</dt><dd>${moduleValue(value)}</dd></div>`).join('')}</dl>`:''}
          ${row.note?`<p>${tr(row.note)}</p>`:''}
          ${name==='enlistment'&&state.signed&&row.group==='open'?action('enlistment-save',t('Save sample notice','নমুনা বিজ্ঞপ্তি সংরক্ষণ করুন'),'button outline',`data-id="${row.id}" aria-pressed="${state.enlistments.includes(row.id)}"`):''}
          ${name==='contract-management'?`<fieldset><legend>${t('Sample milestones','নমুনা মাইলফলক')}</legend>
            ${milestones.map((item,index)=>`<label><input type="checkbox" data-contract-milestone="${index}" ${state.contractChecks.includes(index)?'checked':''}> ${tr(item)}</label>`).join('')}</fieldset>`:''}
        </div>
      </details>`).join('')}</div>`:empty(t('No matching records','মিল আছে এমন রেকর্ড নেই'),t('Try another keyword or change the filter.','অন্য কীওয়ার্ড ব্যবহার করুন বা ফিল্টার পরিবর্তন করুন।'))}`;
}
function modulePage(name) {
  const [, , title,purpose]=moduleTitle(name);
  const config=modules[name];
  const {q='',group=''}=moduleFilters[name] || {};
  return wrap(`${description(tr(title),tr(purpose))}
    <section class="container working module-page">
      <div class="backline">${link(state.signed?'dashboard':'about',icon('back')+' '+t('Back to overview','সংক্ষিপ্ত চিত্রে ফিরুন'),'text-link')}</div>
      <form id="module-filter" data-module="${name}" class="filter-panel module-filter">
        <label>${t('Search sample records','নমুনা রেকর্ড খুঁজুন')}<input type="search" name="q" value="${escape(q)}"></label>
        ${select('group',tr(config.filter),[['',t('All','সব')],...Object.entries(config.groups).map(([key,label])=>[key,tr(label)])],group)}
        <button type="submit" class="button primary">${t('Search','খুঁজুন')}</button>
      </form>
      <div id="module-results">${moduleResults(name)}</div>
    </section>`);
}
function guide() {
  const items = [
    [t('Where can I find sample tenders and awards?','নমুনা দরপত্র ও চুক্তি কোথায় পাব?'),t('Sign in as the demo supplier to search notices, read tender documents and view contract awards.','দরপত্র খুঁজতে, নথি পড়তে ও চুক্তির তথ্য দেখতে ডেমো সরবরাহকারী হিসেবে সাইন ইন করুন।')],
    [t('Where are drafts stored?','খসড়া কোথায় থাকে?'),t('Drafts and saved tenders are stored in this browser. After signing in, open My bids to continue.','খসড়া ও সংরক্ষিত দরপত্র এই ব্রাউজারেই থাকে। সাইন ইন করে আমার দাখিল থেকে আবার শুরু করুন।')],
    [t('Do demo submissions go to a government office?','নমুনা দাখিল কি সরকারি অফিসে যায়?'),t('Demo submissions stay in your browser. Use the official e-GP portal for real procurement.','নমুনা দাখিল আপনার ব্রাউজারেই থাকে। বাস্তব সরকারি ক্রয়ের জন্য সরকারি ই-জিপি পোর্টাল ব্যবহার করুন।')],
    [t('Which time zone applies to deadlines?','সময়সীমায় কোন সময় অঞ্চল ব্যবহৃত হয়?'),t('All tender deadlines use Bangladesh time, UTC+06:00. The dashboard uses a fixed sample calendar.','সব দরপত্রের সময়সীমা বাংলাদেশ সময়ে, ইউটিসি+০৬:০০। ড্যাশবোর্ডে নির্দিষ্ট নমুনা ক্যালেন্ডার ব্যবহৃত হয়েছে।')],
  ];
  return wrap(`${description(t('Contact & help','যোগাযোগ ও সহায়তা'),t('Answers for visitors and demo suppliers.','দর্শনার্থী ও ডেমো সরবরাহকারীদের জন্য উত্তর।'))}
  <section class="container working guide-grid"><div class="panel">${items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  <aside class="panel official"><h2>${t('Official resources','সরকারি তথ্যসূত্র')}</h2>${external(official.portal,t('National e-GP portal','জাতীয় ই-জিপি পোর্টাল'))}${external(official.contact,t('Contact the e-GP help desk','ই-জিপি সহায়তা কেন্দ্রে যোগাযোগ করুন'))}${external(official.registration,t('Official registration steps','সরকারি নিবন্ধনের ধাপ'))}${external(official.manual,t('Tenderer and consultant manual','দরদাতা ও পরামর্শকের নির্দেশিকা'))}${external(official.faq,t('Official FAQ','সরকারি সাধারণ জিজ্ঞাসা'))}</aside></section>`);
}
function signIn(destination = 'dashboard') {
  if (state.signed) { go(destination); return; }
  pendingRoute = destination;
  lastTrigger = document.activeElement;
  dialog.innerHTML=`<div class="dialog-body"><div class="row-between">${mark()}${action('close-dialog',icon('close'),'icon-button',`aria-label="${t('Close','বন্ধ করুন')}"`)}</div>
    <h2 id="signin-title">${t('Access the e-GP workspace','ই-জিপি কর্মক্ষেত্রে প্রবেশ করুন')}</h2>
    <p class="dialog-note">${t('Try first-time registration or returning sign-in with fictional details.','কাল্পনিক তথ্য দিয়ে প্রথমবার নিবন্ধন বা পুনরায় সাইন ইন অনুশীলন করুন।')}</p>
    <div class="access-actions">${action('enter',returningTendererLabel()+icon('arrow'),'button primary')}
    ${action('register',firstTimeTendererLabel()+icon('arrow'),'button outline','data-kind="tenderer"')}
    ${action('register',firstTimeSupplierLabel()+icon('arrow'),'button outline','data-kind="supplier"')}
    ${external(official.password,t('Reset official password','সরকারি অ্যাকাউন্টের পাসওয়ার্ড পুনর্নির্ধারণ'))}</div></div>`;
  dialog.setAttribute('aria-labelledby','signin-title');
  dialog.showModal();
  dialog.querySelector('[data-action=enter]').focus();
}
function enterWorkspace(destination) {
  state.signed=true;
  if (!save()) return;
  lastTrigger=null;
  if (dialog.open) dialog.close();
  go(destination || 'dashboard');
}
function activeRoute() { return location.hash.replace(/^#\/?/,'').split('?')[0]; }
function go(path) {
  if (location.hash===href(path)) render({focus:true});
  else location.hash=href(path);
}
function focusHeading() {
  const heading = document.querySelector('#main h1') || document.querySelector('#main');
  heading?.setAttribute('tabindex','-1');
  heading?.focus({preventScroll:true});
}
function render({focus=false, restore=''}={}) {
  route=activeRoute();
  if (route==='services') {
    route=state.signed?'dashboard':'about';
    history.replaceState(null,'',href(route));
    focus=true;
  }
  if (route==='workspace-registration' || (route==='registration' && state.signed)) {
    route=state.signed?'dashboard':'registration';
    history.replaceState(null,'',href(route));
    focus=true;
  }
  const [name,id]=route.split('/');
  document.documentElement.lang=state.lang;
  document.querySelector('.skip').textContent=t('Skip to content','মূল অংশে যান');
  const item=findTender(id);
  let content;
  if (privateRoutes.has(name) && !state.signed) {
    content=wrap(`<section class="gate"><div class="container gate-inner"><p class="kicker"><i></i>${t('SUPPLIER DEMO','সরবরাহকারী ডেমো')}</p><h1>${t('Sign in to the supplier workspace','সরবরাহকারীর কর্মক্ষেত্রে সাইন ইন করুন')}</h1><p>${t('Continue as Padma Tech, a fictional supplier, to open the page you requested.','আপনার চাওয়া পাতা খুলতে কাল্পনিক সরবরাহকারী পদ্মা টেক হিসেবে এগিয়ে যান।')}</p>
      <div class="button-row">${action('enter',returningTendererLabel()+icon('arrow'),'button primary')}${link(registrationLink(route,'tenderer'),firstTimeTendererLabel(),'button outline')}${link(registrationLink(route,'supplier'),firstTimeSupplierLabel(),'button outline')}</div></div></section>`);
  } else if (route==='' || publicSections.has(route)) content=home();
  else if (name==='tenders' || name==='public-tenders') content=catalogue();
  else if ((name==='tender' || name==='public-tender') && item) content=detail(item);
  else if (name==='bid' && item) content=bidPage(item);
  else if (name==='dashboard') content=dashboard();
  else if (['saved','bids','messages'].includes(name)) content=workList(name);
  else if (name==='awards' || name==='public-contracts') content=awardPage();
  else if (name==='registration') content=registrationPage({t,wrap,external,icon,action,tenderer:new URLSearchParams(location.hash.split('?')[1]).get('kind')==='tenderer'});
  else if (name==='help' || name==='workspace-help') content=guide();
  else if (Object.hasOwn(modules,name)) content=modulePage(name);
  else content=wrap(`${description(t('Page unavailable','পাতা পাওয়া যায়নি'),t('This address does not match a page.','এই ঠিকানায় কোনো পাতা নেই।'),link('',t('Return home','প্রচ্ছদে ফিরুন'),'button primary'))}`);
  app.classList.toggle('registration-page',name==='registration');
  app.innerHTML=content;
  const heading=document.querySelector('h1');
  document.title=`${heading?.innerText.replace(/\s+/g,' ') || 'e-GP'} · e-GP Bangladesh`;
  if (restore) document.querySelector(`[data-focus="${CSS.escape(restore)}"]`)?.focus({preventScroll:true});
  if (focus || (!restore && publicSections.has(route))) {
    const section=publicSections.has(route) && document.getElementById(route);
    if (section) { section.scrollIntoView(); section.focus({preventScroll:true}); }
    else { window.scrollTo(0,0); focusHeading(); }
  }
  storyMotion.refresh([t('Pause ambient motion','দৃশ্যের চলাচল থামান'),t('Resume ambient motion','দৃশ্যের চলাচল চালু করুন')]);
}
function toggleSaved(id) {
  if (!findTender(id)) return;
  state=readState();
  const saved=state.saved.includes(id);
  state.saved = saved ? state.saved.filter(candidate=>candidate!==id) : [...state.saved,id];
  if (!save()) return;
  render({restore:'save-'+id});
  if (!document.activeElement.closest('#app')) focusHeading();
  say(saved?t('Tender removed from your saved list.','দরপত্র সংরক্ষিত তালিকা থেকে সরানো হয়েছে।'):t('Tender saved. Find it in your dashboard.','দরপত্র সংরক্ষিত। ড্যাশবোর্ডে দেখুন।'));
}
function accepted(id) {
  return state.signed && findTender(id)?.status==='open' && state.bids[id]?.status!=='submitted';
}
function updateFilters(form) {
  filter=Object.fromEntries(new FormData(form));
  document.querySelector('#tender-results').innerHTML=tenderResults();
}
document.addEventListener('click', event=>{
  const button=event.target.closest('[data-action]');
  if (!button) return;
  const {action:name,id,focus}=button.dataset;
  if (name==='language') {
    const form=document.querySelector('#bid-form');
    if (form) bidInput=formBid(form);
    state.lang=t('bn','en');
    save();
    render({restore:focus});
  }
  if (name==='motion') storyMotion.toggle();
  if (name==='follow-story' && !motion.matches) {
    event.preventDefault();
    const opening=document.querySelector('.opening');
    if (scrollY<opening.offsetTop+240) window.scrollTo({top:opening.offsetTop+300,behavior:'smooth'});
    else go('story');
  }
  if (name==='menu') {
    const menu=document.querySelector('#public-menu');
    menu.hidden=!menu.hidden;
    button.setAttribute('aria-expanded',String(!menu.hidden));
  }
  if (name==='signin') signIn(route==='registration' ? registrationDestination() : privateRoutes.has(route.split('/')[0]) ? route : 'dashboard');
  if (name==='close-dialog') dialog.close();
  if (name==='register') {
    const firstTime=registrationLink(pendingRoute || 'dashboard',button.dataset.kind);
    lastTrigger=null;
    dialog.close();
    go(firstTime);
  }
  if (name==='registration-sample') fillRegistrationSample(button.form);
  if (name==='registration-back') {
    button.form.hidden=true;
    const account=document.querySelector('#registration-form');
    account.hidden=false;
    account.querySelector('[type=submit]').focus();
  }
  if (name==='enter') enterWorkspace(dialog.open ? pendingRoute : route);
  if (name==='signout') {
    state.signed=false;
    if (save()) go('');
  }
  if (name==='enlistment-save' && state.signed && modules.enlistment.rows.some(row=>row.id===id&&row.group==='open')) {
    state=readState();
    const saved=state.enlistments.includes(id);
    state.enlistments=saved?state.enlistments.filter(item=>item!==id):[...state.enlistments,id];
    if (save()) {
      button.setAttribute('aria-pressed',String(!saved));
      say(saved?t('Sample notice removed.','নমুনা বিজ্ঞপ্তি সরানো হয়েছে।'):t('Sample notice saved.','নমুনা বিজ্ঞপ্তি সংরক্ষিত হয়েছে।'));
    }
  }
  if (name==='bookmark' && state.signed) toggleSaved(id);
  if (name==='bid') {
    if (state.signed) go('bid/'+id);
  }
  if (name==='reset') { filter={q:'',category:'',status:'',office:'',sort:'soon'}; render({restore:'reset'}); }
  if (name==='award-reset') { awardQuery=''; render(); document.querySelector('#award-filter input').focus(); }
  if (name==='draft') {
    const form=document.querySelector('#bid-form');
    state=readState();
    if (!accepted(form.dataset.id)) return render({focus:true});
    bidInput=formBid(form);
    state.bids[form.dataset.id]=bidInput;
    if (save()) say(t('Draft saved. You can reopen it from My bids.','খসড়া সংরক্ষিত। আমার দাখিল থেকে খুলতে পারবেন।'));
  }
  if (name==='edit-bid') { review=false; render({focus:true}); }
  if (name==='submit-bid') {
    state=readState();
    if (!review || !bidInput || !accepted(id)) return render({focus:true});
    state.bids[id]={...bidInput,status:'submitted',submittedAt:new Date().toISOString()};
    if (!save()) return;
    receipt=id;
    review=false;
    bidInput=null;
    render({focus:true});
  }
});
document.addEventListener('submit',event=>{
  const form=event.target;
  event.preventDefault();
  if (form.id==='registration-form') {
    if (!validateRegistration(form,t)) return;
    const profile=document.querySelector('#supplier-profile-form');
    if (!profile) { enterWorkspace(registrationDestination()); return; }
    form.hidden=true;
    profile.hidden=false;
    profile.querySelector('h2').focus();
    return;
  }
  if (form.id==='supplier-profile-form') {
    if (!form.hidden && validateRegistration(form,t)) enterWorkspace(registrationDestination());
    return;
  }
  if (form.id==='tender-filter') updateFilters(form);
  if (form.id==='module-filter') {
    const name=form.dataset.module;
    moduleFilters[name]=Object.fromEntries(new FormData(form));
    document.querySelector('#module-results').innerHTML=moduleResults(name);
  }
  if (form.id==='award-filter') {
    awardQuery=new FormData(form).get('q');
    document.querySelector('#award-results').innerHTML=awardResults();
  }
  if (form.id==='bid-form') {
    state=readState();
    if (!accepted(form.dataset.id)) return render({focus:true});
    const entry=formBid(form);
    if (!checkBid(form,entry)) return;
    bidInput=entry;
    review=true;
    render({focus:true});
  }
});
document.addEventListener('change',event=>{
  const form=event.target.closest('#tender-filter');
  if (form && event.target.matches('select')) updateFilters(form);
  const milestone=event.target.closest('[data-contract-milestone]');
  if (milestone && state.signed && route==='contract-management') {
    const index=Number(milestone.dataset.contractMilestone);
    if (!milestones[index]) return;
    state=readState();
    const checks=new Set(state.contractChecks);
    if (milestone.checked) checks.add(index);
    else checks.delete(index);
    state.contractChecks=[...checks];
    if (save()) say(t('Sample progress saved.','নমুনা অগ্রগতি সংরক্ষিত হয়েছে।'));
    else milestone.checked=state.contractChecks.includes(index);
  }
});
document.addEventListener('input',event=>{
  const field=event.target.closest('#bid-form [aria-invalid="true"]');
  if (!field) return;
  field.removeAttribute('aria-invalid');
  document.getElementById(field.name+'-error').textContent='';
});
dialog.addEventListener('click', event=>{ if (event.target===dialog) dialog.close(); });
dialog.addEventListener('close',()=>{
  if (lastTrigger?.isConnected) lastTrigger.focus();
  pendingRoute='';
});
window.addEventListener('hashchange',()=>{
  review=false;
  bidInput=null;
  if (!activeRoute().startsWith('bid/')) receipt='';
  render({focus:true});
});
document.querySelector('.skip').addEventListener('click',event=>{
  event.preventDefault();
  const main=document.querySelector('#main');
  main?.focus();
  main?.scrollIntoView();
});
window.addEventListener('storage',event=>{
  if (event.key!==key) return;
  const previouslySigned=state.signed;
  state=readState();
  if (previouslySigned!==state.signed) render();
});
render();
