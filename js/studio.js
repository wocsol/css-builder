const $ = (id) => document.getElementById(id);
const state = { tab:'html' };
const fields = ['preset','topbar','leftSidebar','rightSidebar','footer','darkTheme','boxed','containerWidth','sidebarWidth','rightWidth','gap','padding','radius','primary','accent','background','surface','desktopCols','tabletCols','mobileCols'];
function readState(){
  return {
    preset:$('preset').value, topbar:$('topbar').checked, leftSidebar:$('leftSidebar').checked, rightSidebar:$('rightSidebar').checked, footer:$('footer').checked, dark:$('darkTheme').checked, boxed:$('boxed').checked,
    containerWidth:$('containerWidth').value, sidebarWidth:$('sidebarWidth').value, rightWidth:$('rightWidth').value, gap:$('gap').value, padding:$('padding').value, radius:$('radius').value,
    primary:$('primary').value, accent:$('accent').value, background:$('background').value, surface:$('surface').value,
    desktop:$('desktopCols').value, tablet:$('tabletCols').value, mobile:$('mobileCols').value
  };
}
function appClass(s){
  let type = s.leftSidebar && s.rightSidebar ? 'rgs-app-two-sidebars' : s.leftSidebar ? 'rgs-app-left-sidebar' : s.rightSidebar ? 'rgs-app-right-sidebar' : 'rgs-app-basic';
  return ['rgs-app', type, s.topbar?'rgs-has-topbar':'', s.footer?'rgs-has-footer':'', s.boxed?'rgs-app-boxed':'', s.dark?'rgs-theme-dark':''].filter(Boolean).join(' ');
}
function styleVars(s){return `--rgs-container:${s.containerWidth}px; --rgs-sidebar-width:${s.sidebarWidth}px; --rgs-right-width:${s.rightWidth}px; --rgs-gap:${s.gap}px; --rgs-padding:${s.padding}px; --rgs-radius:${s.radius}px; --rgs-primary:${s.primary}; --rgs-accent:${s.accent}; --rgs-bg:${s.background}; --rgs-surface:${s.surface};`;}
function contentByPreset(s){
  const gridClass = `rgs-grid rgs-grid-${s.desktop} rgs-grid-md-${s.tablet} rgs-grid-sm-${s.mobile}`;
  if(s.preset === 'saas') return `<section class="rgs-card"><span class="rgs-badge">SaaS</span><h1>Build better products faster</h1><p>Hero section with feature and pricing grid.</p><button class="rgs-btn">Get Started</button></section><section class="${gridClass}"><div class="rgs-card">Feature One</div><div class="rgs-card">Feature Two</div><div class="rgs-card">Feature Three</div></section>`;
  if(s.preset === 'ecommerce') return `<section class="${gridClass}"><div class="rgs-card">Product Card</div><div class="rgs-card">Product Card</div><div class="rgs-card">Product Card</div><div class="rgs-card">Product Card</div></section>`;
  if(s.preset === 'portfolio') return `<section class="${gridClass}"><div class="rgs-card" style="height:140px">Project</div><div class="rgs-card" style="height:220px">Project</div><div class="rgs-card" style="height:170px">Project</div></section>`;
  if(s.preset === 'blog' || s.preset === 'magazine') return `<section class="${gridClass}"><article class="rgs-card"><h3>Article Title</h3><p>Responsive article card.</p></article><article class="rgs-card"><h3>Article Title</h3><p>Responsive article card.</p></article></section>`;
  if(s.preset === 'docs' || s.preset === 'knowledgebase') return `<article class="rgs-card"><h2>Documentation Page</h2><p>Use generated classes and variables in your project.</p><pre>class="rgs-grid rgs-grid-${s.desktop} rgs-grid-md-${s.tablet} rgs-grid-sm-${s.mobile}"</pre></article>`;
  return `<section class="${gridClass}"><div class="rgs-stat"><span>Users</span><strong>2,543</strong></div><div class="rgs-stat"><span>Orders</span><strong>1,230</strong></div><div class="rgs-stat"><span>Revenue</span><strong>$45k</strong></div></section><div class="rgs-card chart-card"></div>`;
}
function htmlCode(s){
return `<div class="${appClass(s)}" style="${styleVars(s)}">
${s.topbar?'  <header class="rgs-topbar">Topbar / Navigation</header>\n':''}${s.leftSidebar?'  <aside class="rgs-sidebar">Left Sidebar</aside>\n':''}${s.rightSidebar?'  <aside class="rgs-rightbar">Right Sidebar</aside>\n':''}  <main class="rgs-content">
    ${contentByPreset(s).replaceAll('\n','\n    ')}
  </main>
${s.footer?'  <footer class="rgs-footer">Footer Area</footer>\n':''}</div>`;
}
function cssCode(s){
return `:root{
  --rgs-primary:${s.primary};
  --rgs-accent:${s.accent};
  --rgs-bg:${s.background};
  --rgs-surface:${s.surface};
  --rgs-container:${s.containerWidth}px;
  --rgs-sidebar-width:${s.sidebarWidth}px;
  --rgs-right-width:${s.rightWidth}px;
  --rgs-gap:${s.gap}px;
  --rgs-padding:${s.padding}px;
  --rgs-radius:${s.radius}px;
}

.custom-responsive-grid{
  display:grid;
  gap:var(--rgs-gap);
  grid-template-columns:repeat(${s.desktop},1fr);
}
@media(max-width:992px){.custom-responsive-grid{grid-template-columns:repeat(${s.tablet},1fr)}}
@media(max-width:640px){.custom-responsive-grid{grid-template-columns:repeat(${s.mobile},1fr)}}`;
}
function reactCode(s){return `export default function GeneratedLayout(){
  return (
    <div className="${appClass(s)}" style={{
      '--rgs-container':'${s.containerWidth}px', '--rgs-sidebar-width':'${s.sidebarWidth}px', '--rgs-right-width':'${s.rightWidth}px', '--rgs-gap':'${s.gap}px', '--rgs-padding':'${s.padding}px', '--rgs-radius':'${s.radius}px', '--rgs-primary':'${s.primary}', '--rgs-accent':'${s.accent}'
    }}>
      ${s.topbar?'<header className="rgs-topbar">Topbar</header>':''}
      ${s.leftSidebar?'<aside className="rgs-sidebar">Left Sidebar</aside>':''}
      ${s.rightSidebar?'<aside className="rgs-rightbar">Right Sidebar</aside>':''}
      <main className="rgs-content">Generated content here</main>
      ${s.footer?'<footer className="rgs-footer">Footer</footer>':''}
    </div>
  );
}`;}
function tailwindCode(s){return `<div class="grid gap-[${s.gap}px] p-[${s.padding}px] max-w-[${s.containerWidth}px] mx-auto ${s.dark?'bg-slate-950 text-white':'bg-slate-50 text-slate-950'}">
  ${s.topbar?'<header class="rounded-xl bg-white p-4 shadow">Topbar</header>':''}
  <div class="grid lg:grid-cols-[${s.leftSidebar?s.sidebarWidth+'px_':''}1fr${s.rightSidebar?'_'+s.rightWidth+'px':''}] gap-[${s.gap}px]">
    ${s.leftSidebar?'<aside class="rounded-xl bg-white p-4 shadow">Sidebar</aside>':''}
    <main class="rounded-xl bg-white p-4 shadow">Content</main>
    ${s.rightSidebar?'<aside class="rounded-xl bg-white p-4 shadow">Rightbar</aside>':''}
  </div>
  ${s.footer?'<footer class="rounded-xl bg-white p-4 shadow">Footer</footer>':''}
</div>`;}
function updateOutputs(){
  const s = readState();
  ['containerWidth','sidebarWidth','rightWidth','gap','padding','radius'].forEach(k=>$(k+'Out').textContent=$(k).value+'px');
  $('preview').innerHTML = htmlCode(s);
  const map = {html:htmlCode(s), css:cssCode(s), react:reactCode(s), tailwind:tailwindCode(s)};
  $('codeBox').textContent = map[state.tab];
}
function copyText(text){navigator.clipboard?.writeText(text); const t=$('toast'); t.textContent='Copied'; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1200)}
function loadPreset(key){const p=RGS_PRESETS[key]; if(!p)return; $('preset').value=key; $('topbar').checked=p.topbar; $('leftSidebar').checked=p.leftSidebar; $('rightSidebar').checked=p.rightSidebar; $('footer').checked=p.footer; $('darkTheme').checked=p.dark; $('desktopCols').value=p.desktop; $('tabletCols').value=p.tablet; $('mobileCols').value=p.mobile; updateOutputs();}
function initPresetCards(){const wrap=$('presetCards'); Object.entries(RGS_PRESETS).forEach(([key,p])=>{const div=document.createElement('div'); div.className='preset-card'; div.innerHTML=`<strong>${p.name}</strong><p>${p.desc}</p><small>Click to generate</small>`; div.onclick=()=>loadPreset(key); wrap.appendChild(div);});}
fields.forEach(id=>$(id).addEventListener('input',updateOutputs));
$('preset').addEventListener('change',e=>loadPreset(e.target.value));
document.querySelectorAll('.code-tabs button').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.code-tabs button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');state.tab=btn.dataset.tab;updateOutputs();});
$('copyHtml').onclick=()=>copyText(htmlCode(readState())); $('copyCss').onclick=()=>copyText(cssCode(readState()));
$('downloadCode').onclick=()=>{const s=readState(); const blob=new Blob([htmlCode(s)+'\n\n<style>\n'+cssCode(s)+'\n</style>'],{type:'text/html'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='res-grid-generated-layout.html'; a.click();};
initPresetCards(); updateOutputs();
