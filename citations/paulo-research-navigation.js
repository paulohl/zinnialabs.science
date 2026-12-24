/*
 * Optional companion for the three Zinnia WordPress pages and the static research hub.
 * Load once with <script defer src="/paulo-leocadio/paulo-research-navigation.js"></script>
 * Changes the current view only. Remove the script tag to undo it.
 */
(function () {
  'use strict';
  const base = 'https://zinnia.holdings/paulo-leocadio/';
  const index = base + 'paulo-leocadio-research-citations.html';
  const impact = base + 'paulo-leocadio-research-impact.html';
  const hub = base + 'paulo-leocadio-research-hub.html';
  const orcid = 'https://orcid.org/0000-0002-4992-4541';
  const amazon = 'https://www.amazon.com/author/pauloleocadio';
  const lair = 'https://www.themisfitslair.com/';
  const primary = [
    ['Citations',index], ['Research impact',impact], ['Publications · ORCID',orcid], ['Books · Amazon',amazon]
  ];
  function anchor(label,url) {
    const a = document.createElement('a');
    a.textContent=label;
    a.href=url;
    return a;
  }
  function retarget(a,label,url) {
    a.href=url;
    a.removeAttribute('target');
    a.removeAttribute('title');
    a.removeAttribute('aria-label');
    // Salient uses a span on desktop, a direct text node in its slide-out menu.
    const name = a.querySelector('.menu-title-text');
    const text = [...a.childNodes].find(n=>n.nodeType===3 && n.textContent.trim());
    if (name) name.textContent=label;
    else if (text) text.textContent=label;
    else a.prepend(document.createTextNode(label));
  }
  function menu(group) {
    const parent=group.querySelector(':scope > a');
    const list=group.querySelector(':scope > ul.sub-menu');
    if (!parent || !list || parent.href!==lair) return;
    const old=[...list.children];
    // Leave an already edited or expanded submenu alone.
    const expected=[base+'references/',lair+'books.html',lair+'citations.html'];
    if (old.length!==expected.length || !expected.every(url=>old.some(li=>li.querySelector('a')?.href===url))) return;
    const desktop=!!parent.querySelector('.menu-title-text');
    retarget(parent,'Research & books',hub);
    const items=[...primary,['The Misfits Lair',lair]].map(([name,url])=>{
      const li=document.createElement('li');
      li.className='menu-item menu-item-type-custom menu-item-object-custom'+(desktop?' nectar-regular-menu-item':'');
      const a=anchor(name,url);
      if (desktop) {
        const label=document.createElement('span');
        label.className='menu-title-text';
        label.textContent=name;
        a.replaceChildren(label);
      }
      li.append(a);
      return li;
    });
    list.replaceChildren(...items);
  }
  function profile() {
    // Keep the other profile destinations available under a single disclosure.
    for (const original of document.querySelectorAll('.page-submenu')) {
      const all=[...original.querySelectorAll('li > a[href]')];
      if (!all.some(a=>a.href===orcid) || !all.some(a=>a.href===lair+'published-work.html')) continue;
      const nav=document.createElement('nav');
      nav.setAttribute('aria-label','Research and books');
      nav.className='phl-research-nav';
      const row=document.createElement('div');
      for (const [label,url] of primary) row.append(anchor(label,url));
      const details=document.createElement('details');
      const summary=document.createElement('summary');
      summary.textContent='More profiles';
      const more=document.createElement('div');
      for (const a of all) {
        if ([orcid,amazon,'https://amazon.com/author/pauloleocadio',lair+'published-work.html'].includes(a.href)) continue;
        if (a.protocol==='https:' || a.protocol==='http:') more.append(anchor(a.textContent.trim(),a.href));
      }
      details.append(summary,more);
      nav.append(row,details);
      original.replaceWith(nav);
    }
    for (const a of document.querySelectorAll('.flip-box-back a[href]')) {
      if (a.href===lair+'published-work.html') retarget(a,'Publications · ORCID',orcid);
      if (a.href===lair+'citations.html') retarget(a,'Citation index',index);
      if (a.href===lair+'books.html') retarget(a,'Amazon Author',amazon);
    }
  }
  function landing(which) {
    const product=which==='aws'?'9365890616':'9365893186';
    const buy=document.querySelector('a.nectar-button[href="https://www.amazon.com/dp/'+product+'"]');
    if (!buy || document.querySelector('.phl-book-citations')) return;
    const a=anchor('View chapter citations',index+'?book='+which);
    a.className='phl-book-citations';
    buy.after(a);
  }
  function start() {
    const b=document.body;
    if (!b || b.dataset.phlResearchNav) return;
    const path=location.pathname.replace(/\/+$/,'');
    if (path.endsWith('/paulo-leocadio-research-hub.html')) {
      for (const a of document.querySelectorAll('.identity a[href]')) {
        if (a.href===lair+'published-work.html') retarget(a,'Citations',index);
      }
      return;
    }
    const personal=b.classList.contains('page-id-2570') || path==='/phml';
    const aws=b.classList.contains('page-id-2457') || path==='/paulo-leocadio/2393-1';
    const nlp=b.classList.contains('page-id-2455') || ['/2393-2','/paulo-leocadio/2393-2'].includes(path);
    if (!personal && !aws && !nlp) return;
    b.dataset.phlResearchNav='1';
    const css=document.createElement('style');
    css.textContent=[
      '.phl-research-nav{background:#0d100e;border:1px solid #303b33;border-radius:12px;padding:12px 15px;color:#e7f0e9;text-align:center;margin:12px auto}',
      '.phl-research-nav>div,.phl-research-nav details>div{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:5px 24px}',
      '.phl-research-nav a,.phl-research-nav summary{color:#d3dfd6!important;font:500 15px/1.5 system-ui,sans-serif;cursor:pointer;padding:7px 0;text-decoration:none}',
      '.phl-research-nav>div a,.phl-research-nav summary{color:#a3fb76!important}',
      '.phl-research-nav summary{width:fit-content;margin:2px auto 0;font-size:14px}',
      '.phl-research-nav details[open] summary{margin-bottom:8px}',
      '.phl-research-nav a:hover,.phl-research-nav summary:hover{text-decoration:underline;text-underline-offset:4px}',
      'a.phl-book-citations{background:#101510!important;display:inline-block;margin:6px 10px;padding:10px 18px;color:#a3fb76!important;border:1px solid #4b693f;border-radius:7px;font:600 14px/1.5 system-ui,sans-serif;text-align:center}',
      'a.phl-book-citations:hover{background:#20341c!important}',
      '.phl-research-nav :focus-visible,a.phl-book-citations:focus-visible{outline:2px solid #72cb48;outline-offset:3px}'
    ].join('\n');
    document.head.append(css);
    document.querySelectorAll('li.menu-item-1107').forEach(menu);
    if (personal) profile();
    if (aws || nlp) landing(aws?'aws':'nlp');
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
