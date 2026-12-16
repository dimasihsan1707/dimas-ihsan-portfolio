const menu=document.querySelector(".mobile-menu"),nav=document.querySelector(".topbar nav");
menu?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const configured=window.SUPABASE_URL?.startsWith("https://")&&window.SUPABASE_ANON_KEY&&window.supabase;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function setText(sel,value){const el=document.querySelector(sel);if(el&&value!==undefined)el.textContent=value;}
function renderList(container,items,fn){const el=document.querySelector(container);if(!el)return;el.innerHTML="";(items||[]).forEach((item,i)=>el.append(fn(item,i)));}
function renderContent(c){
 if(!c)return;
 const p=c.profile||{},a=c.about||{},x=c.experience||{},sk=c.expertise||{},pr=c.projects||{},act=c.activities||{},ed=c.education||{},co=c.contact||{},nv=c.navigation||{};
 setText(".profile-copy .eyebrow",p.eyebrow);const heroName=document.querySelector(".profile-copy h1");if(heroName)heroName.innerHTML=`${esc(p.name)}<br><em>${esc(p.surname)}</em>`;
 const role=document.querySelector(".profile-copy .role");if(role)role.textContent=p.role||"";
 const intro=document.querySelector(".profile-copy .intro");if(intro)intro.textContent=p.intro||"";
 const ctas=document.querySelectorAll(".profile-copy .actions a");if(ctas[0])ctas[0].textContent=p.ctaPrimary||"Explore";if(ctas[1])ctas[1].textContent=p.ctaSecondary||"Contact";
 setText(".portrait-note",p.portraitNote);
 const facts=document.querySelector(".quick-facts");if(facts)facts.innerHTML=(p.quickFacts||[]).map(f=>`<span><b>${esc(f.value)}</b> ${esc(f.label)}</span><i></i>`).join("").replace(/<i><\/i>$/,"");
 setText(".intro-strip p",c.introStrip?.text);setText(".intro-strip span",c.introStrip?.label);
 setText("#about .section-label",a.label);const ah=document.querySelector("#about h2");if(ah)ah.innerHTML=`${esc(a.heading)}<br><em>${esc(a.emphasis)}</em>`;
 const ac=document.querySelector("#about .body-copy");if(ac)ac.innerHTML=(a.paragraphs||[]).map(t=>`<p>${esc(t)}</p>`).join("");
 setText("#experience .section-label",x.label);const xh=document.querySelector("#experience .section-title-row h2");if(xh)xh.innerHTML=`${esc(x.heading)}<br><em>${esc(x.emphasis)}</em>`;setText("#experience .section-title-row>p",x.description);
 renderList("#experience .timeline",x.items,(it)=>{const art=document.createElement("article");art.className="timeline-item";art.innerHTML=`<div class="time">${esc(it.period)}</div><div><h3>${esc(it.title)}</h3><p class="org">${esc(it.organization)}</p><ul>${(it.bullets||[]).map(b=>`<li>${esc(b)}</li>`).join("")}</ul></div>`;return art;});
 setText("#expertise .section-label",sk.label);const kh=document.querySelector("#expertise .section-title-row h2");if(kh)kh.innerHTML=`${esc(sk.heading)}<br><em>${esc(sk.emphasis)}</em>`;setText("#expertise .section-title-row>p",sk.description);
 renderList("#expertise .skill-grid",sk.items,(it)=>{const el=document.createElement("article");el.innerHTML=`<span>${esc(it.number)}</span><h3>${esc(it.title)}</h3><p>${esc(it.description)}</p>`;return el;});
 setText("#projects .section-label",pr.label);const ph=document.querySelector("#projects .section-title-row h2");if(ph)ph.innerHTML=`${esc(pr.heading)}<br><em>${esc(pr.emphasis)}</em>`;setText("#projects .section-title-row>p",pr.description);
 renderList("#projects .project-grid",pr.items,(it,i)=>{const el=document.createElement("article");el.className="project-card";const art=document.createElement("div");art.className="project-art "+(it.art||"art-one");if(it.image_url){art.style.backgroundImage=`linear-gradient(0deg,#111820aa,#11182022),url("${it.image_url}")`;art.style.backgroundSize="cover";art.style.backgroundPosition="center";}else{art.innerHTML=`<span>${String(i+1).padStart(2,"0")}</span><b>${esc(it.visualLabel||"SELECTED WORK")}</b>`;}const meta=document.createElement("div");meta.className="project-meta";meta.innerHTML=`<span>${esc(it.category)}</span><h3>${esc(it.title)}</h3><p>${esc(it.description)}</p><small>${esc(it.tools||"")}</small>`;el.append(art,meta);return el;});
 setText("#activities .section-label",act.label);const gh=document.querySelector("#activities .section-title-row h2");if(gh)gh.innerHTML=`${esc(act.heading)}<br><em>${esc(act.emphasis)}</em>`;setText("#activities .section-title-row>p",act.description);
 setText("#education .section-label",ed.label);const eh=document.querySelector("#education .education-row h2");if(eh)eh.innerHTML=`${esc(ed.heading)}<br><em>${esc(ed.emphasis)}</em>`;setText("#education .education-row h3",ed.degree);setText("#education .education-row>div:nth-child(2)>p",ed.institution);const gpa=document.querySelector(".gpa");if(gpa)gpa.innerHTML=`${esc(ed.gpa)} <small>${esc(ed.honor)}</small>`;setText(".subjects",ed.subjects);
 renderList("#education .credentials",ed.credentials,(it)=>{const el=document.createElement("div");el.innerHTML=`<span>${esc(it.label)}</span><b>${esc(it.value)}</b>`;return el;});
 setText("#contact .section-label",co.label);const ch=document.querySelector("#contact h2");if(ch)ch.innerHTML=`${esc(co.heading)}<br><em>${esc(co.emphasis)}</em>`;setText("#contact .contact-inner>p",co.description);
 const links=document.querySelector(".contact-links");if(links){links.innerHTML="";const cv=document.createElement("a");cv.id="downloadCv";cv.hidden=true;cv.textContent="Download CV ↓";links.append(cv);if(co.email){const e=document.createElement("a");e.href="mailto:"+co.email;e.textContent=co.email+" ↗";links.append(e);}if(co.linkedin){const l=document.createElement("a");l.href=co.linkedin;l.target="_blank";l.rel="noreferrer";l.textContent="LinkedIn ↗";links.append(l);}if(co.instagram){const ig=document.createElement("a");ig.href=co.instagram;ig.target="_blank";ig.rel="noreferrer";ig.textContent="Instagram ↗";links.append(ig);}}
 setText("footer span:last-of-type",`© ${new Date().getFullYear()} ${co.footer||"DIMAS IHSAN PANGESTU"}`);
 const labels=[nv.about,nv.experience,nv.expertise,nv.projects,nv.activities,nv.contact];document.querySelectorAll(".topbar nav a").forEach((el,i)=>{if(labels[i])el.textContent=labels[i];});
}
async function loadPublicAssets(sb){const {data}=await sb.from("site_assets").select("*");(data||[]).forEach(a=>{if(a.asset_key==="profile_photo"){const im=document.getElementById("profilePhoto");if(im)im.src=a.public_url;}if(a.asset_key==="cv"){const link=document.getElementById("downloadCv");if(link){link.href=a.public_url;link.hidden=false;link.target="_blank";link.rel="noreferrer";}}});}
async function loadActivityGallery(sb){const grid=document.getElementById("activityGrid");if(!grid)return;const {data,error}=await sb.from("portfolio_activities").select("id,title,description,image_url,sort_order").eq("published",true).order("sort_order").order("created_at");if(error){grid.innerHTML="<p>Dokumentasi kegiatan belum dapat dimuat.</p>";return;}grid.innerHTML="";(data||[]).forEach(it=>{const f=document.createElement("figure"),im=document.createElement("img"),cap=document.createElement("figcaption"),t=document.createElement("b"),d=document.createElement("span");im.src=it.image_url;im.alt=it.title;im.loading="lazy";t.textContent=it.title;d.textContent=it.description;cap.append(t,d);f.append(im,cap);grid.append(f);});}
if(configured){const sb=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);(async()=>{const {data,error}=await sb.from("portfolio_site_content").select("content").eq("content_key","main").eq("published",true).maybeSingle();if(!error&&data?.content)renderContent(data.content);await loadPublicAssets(sb);await loadActivityGallery(sb);})();}else console.warn("Supabase configuration missing.");
document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));

// Reveal sections and cards as they enter the viewport.
(function initScrollReveal(){
  const targets = document.querySelectorAll('main section, .timeline-item, .skill-grid article, .project-card, #activityGrid figure, .credentials > div');
  if (!targets.length) return;
  document.documentElement.classList.add('js-reveal-ready');
  targets.forEach((el, index) => {
    el.setAttribute('data-reveal', '');
    if (el.matches('.timeline-item, .skill-grid article, .project-card, #activityGrid figure, .credentials > div')) {
      el.style.transitionDelay = `${(index % 4) * 90}ms`;
    }
  });
  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(el => observer.observe(el));
})();
