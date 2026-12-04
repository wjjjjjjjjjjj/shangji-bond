(() => {
'use strict';
const items=window.TREAT_PRODUCTS||[], groups=window.TREAT_COLLECTIONS||{}, home=document.getElementById('home'),view=document.getElementById('view'),main=document.getElementById('main'),menu=document.getElementById('menu-switch'),nav=document.getElementById('navlinks');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src=p=>'assets/product-catalogue.pdf#page='+Number(p.page), title=id=>(groups[id]||[])[0]||'Collection', info=id=>(groups[id]||[])[1]||'', controls=new Map();
function closeMenu(){if(menu&&nav){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}}
if(menu&&nav)menu.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){closeMenu();menu.focus();}});nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
const card=p=>`<article class="product-tile"><a href="#product/${Number(p.id)}"><div class="product-image"><img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy"></div><div class="pcopy"><span class="overline">${esc(title(p.category))} · ${esc(p.pet)}</span><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><span class="product-link">View details <span aria-hidden="true">→</span></span></div></a></article>`;
function browse(type,id){const key=type+'/'+(id||''),state=controls.get(key)||{q:'',group:'all',pet:'all'};controls.set(key,state);const isGroup=type==='collection',species=type==='browse'&&['dog','cat'].includes(id)?id:'',base=items.filter(p=>(!isGroup||p.category===id)&&(!species||p.pet.toLowerCase()===species));const label=isGroup?title(id):species?(species==='cat'?'Cat treats':'Dog treats'):'All treats';document.title=label+' | Huanwangpu';view.innerHTML=`<section class="catalog-head"><div class="wrap"><a class="crumb" href="#home">Home</a><span aria-hidden="true"> / </span><span>${esc(label)}</span><p class="overline">Product catalogue</p><h1>${esc(label)}</h1><p class="intro">${esc(isGroup?info(id):species==='cat'?'Discover the shapes, textures and flavours in our cat treat range.':species==='dog'?'Compare chews, jerky and bite-sized rewards for dogs.':'Browse by collection or pet, then open a treat to see what sets it apart.')}</p></div></section><div class="wrap browse-body"><div class="filter-bar"><label class="search-label">Search treats<input type="search" id="product-find" placeholder="Try a name or ingredient" value="${esc(state.q)}"></label>${!isGroup?`<label>Collection<select id="group-filter"><option value="all">All collections</option>${Object.keys(groups).filter(k=>base.some(p=>p.category===k)).map(k=>`<option value="${esc(k)}"${state.group===k?' selected':''}>${esc(title(k))}</option>`).join('')}</select></label>`:''}${!species?`<label>For<select id="pet-filter"><option value="all">All pets</option>${['Dog','Cat'].filter(k=>base.some(p=>p.pet===k)).map(k=>`<option value="${k}"${state.pet===k?' selected':''}>${k==='Dog'?'Dogs':'Cats'}</option>`).join('')}</select></label>`:''}</div><p id="result-count" class="count" aria-live="polite"></p><div id="results" class="catalog-grid"></div></div>`;
const field=view.querySelector('#product-find'),gf=view.querySelector('#group-filter'),pf=view.querySelector('#pet-filter');const update=()=>{state.q=field.value;state.group=gf?gf.value:'all';state.pet=pf?pf.value:'all';const terms=state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);const found=base.filter(p=>(state.group==='all'||p.category===state.group)&&(state.pet==='all'||p.pet===state.pet)&&terms.every(t=>[p.name,p.description,p.keywords,title(p.category),...Object.values(p.details||{})].join(' ').toLowerCase().includes(t)));view.querySelector('#result-count').textContent=`${found.length} product ${found.length===1?'family':'families'}`;view.querySelector('#results').innerHTML=found.length?found.map(card).join(''):'<div class="no-hits"><h2>No treats match these filters.</h2><p>Try a different ingredient or reset your selection.</p><button type="button" class="reset-button" id="reset-results">Reset filters</button></div>';view.querySelector('#reset-results')?.addEventListener('click',()=>{field.value='';if(gf)gf.value='all';if(pf)pf.value='all';update();field.focus();});};field.addEventListener('input',update);gf?.addEventListener('change',update);pf?.addEventListener('change',update);update();}
function productInquiry(product) {
  const chat = new URL('https://wa.me/8615669943669');
  const productPage = 'https://www.huanwangpu.com/#product/' + encodeURIComponent(product.id);
  const message = "Hello Huanwangpu! I'm interested in " + product.name
    + ". Could you share pricing and minimum order quantities?\n" + productPage;
  chat.searchParams.set('text', message);
  return chat.href;
}
function product(id){const p=items.find(x=>String(x.id)===id);if(!p){missing();return;}const facts=Object.entries(p.details||{}).filter(([k,v])=>!['source','pages','pet'].includes(k.toLowerCase())&&v);const related=items.filter(x=>x.id!==p.id&&x.category===p.category).concat(items.filter(x=>x.id!==p.id&&x.category!==p.category&&x.pet===p.pet)).slice(0,3);document.title=p.name+' | Huanwangpu';view.innerHTML=`<div class="wrap detail-body"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><a href="#browse">All treats</a><span>/</span><a href="#collection/${esc(p.category)}">${esc(title(p.category))}</a></nav><article class="detail-layout"><div class="detail-image"><img src="${esc(p.photo)}" alt="${esc(p.name)}"></div><div class="detail-copy"><div class="detail-summary"><p class="overline">${esc(title(p.category))} · ${esc(p.pet)} treats</p><h1>${esc(p.name)}</h1><p class="intro">${esc(p.description)}</p><a class="wa-action wa-product" href="${esc(productInquiry(p))}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp about ${esc(p.name)}"><img class="wa-mark" src="whatsapp.svg" width="24" height="24" alt=""><span>Chat on WhatsApp</span></a></div><div class="detail-information">${facts.length?`<h2>Product details</h2><dl class="product-facts">${facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''}<a class="source-link" target="_blank" rel="noopener" href="${src(p)}">Open catalogue · ${String(p.pages||p.page).match(/[-–—]/)?'pages':'page'} ${esc(p.pages||p.page)} <span aria-hidden="true">↗</span></a></div></div></article>${related.length?`<section class="related"><p class="overline">Keep exploring</p><h2>More treats to discover</h2><div class="catalog-grid">${related.map(card).join('')}</div><a class="source-link" href="#browse">Browse all treats <span aria-hidden="true">→</span></a></section>`:''}</div>`;}
function collections() {
  document.title = 'Collections | Huanwangpu';
  const cards = Object.entries(groups).map(([id, [name, description]]) => {
    const representative = items.find(item => item.category === id);
    if (!representative) return '';
    return `<article class="product-tile"><a href="#collection/${esc(id)}">
      <div class="product-image"><img loading="lazy" src="${esc(representative.photo)}" alt="${esc(representative.name)}"></div>
      <div class="pcopy"><h3>${esc(name)}</h3><p>${esc(description)}</p><span class="product-link">View collection →</span></div>
    </a></article>`;
  });
  view.innerHTML = `<section class="catalog-head"><div class="wrap">
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span>/</span><span>Collections</span></nav>
    <p class="overline">Product catalogue</p><h1>Collections</h1></div></section>
    <div class="wrap browse-body"><div class="catalog-grid">${cards.join('')}</div></div>`;
}
function missing(){document.title='Page not found | Huanwangpu';view.innerHTML='<section class="wrap browse-body"><h1>Page not found</h1><a class="source-link" href="#browse">Browse all treats →</a></section>';}
function route(initial = false) {
  const hash = location.hash.slice(1) || 'home';
  const [type, id] = hash.split('/');
  const landing = type === 'home';
  closeMenu();
  home.hidden = !landing;
  view.hidden = landing;
  if (landing) document.title = 'Huanwangpu | Pet Treat Collection';
  else if (type === 'collections') collections();
  else if (type === 'browse' || (type === 'collection' && groups[id])) browse(type, id);
  else if (type === 'product') product(id);
  else missing();
  if (!initial) {
    window.scrollTo(0, 0);
    main.focus({preventScroll:true});
  }
}
window.addEventListener('hashchange', () => route());
route(true);
})();
