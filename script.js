document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.querySelector(".mobile-menu"),nav=document.querySelector(".topbar nav");
menu?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const configured=window.SUPABASE_URL?.startsWith("https://")&&window.SUPABASE_ANON_KEY&&window.supabase;
if(configured){const sb=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);(async()=>{const {data}=await sb.from("site_assets").select("*");(data||[]).forEach(a=>{if(a.asset_key==="profile_photo")document.getElementById("profilePhoto").src=a.public_url;if(a.asset_key==="cv"){const link=document.getElementById("downloadCv");link.href=a.public_url;link.hidden=false;link.target="_blank";link.rel="noreferrer";}});})();}

if(configured){const sb=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);sb.from("portfolio_projects").select("*").eq("published",true).order("created_at",{ascending:false}).then(({data})=>{const grid=document.querySelector(".project-grid");(data||[]).forEach(p=>{const card=document.createElement("article");card.className="project-card";const art=document.createElement("div");art.className="project-art art-one";if(p.image_url){art.style.backgroundImage=`linear-gradient(0deg,#111820aa,#11182022),url("${p.image_url}")`;art.style.backgroundSize="cover";art.style.backgroundPosition="center";}const meta=document.createElement("div");meta.className="project-meta";const cat=document.createElement("span");cat.textContent=p.category||"SELECTED PROJECT";const h=document.createElement("h3");h.textContent=p.title;const d=document.createElement("p");d.textContent=p.description;meta.append(cat,h,d);card.append(art,meta);grid.append(card);});});}


/* Public Professional Activities Gallery — only published items are visible. */
if(configured){
  const galleryClient=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);
  const galleryGrid=document.getElementById("activityGrid");
  if(galleryGrid){
    galleryClient.from("portfolio_activities").select("id,title,description,image_url,sort_order")
      .eq("published",true).order("sort_order",{ascending:true}).order("created_at",{ascending:true})
      .then(({data,error})=>{
        if(error){galleryGrid.innerHTML='<p class="activity-loading">Dokumentasi kegiatan belum dapat dimuat.</p>';return;}
        galleryGrid.innerHTML="";
        if(!data?.length){galleryGrid.innerHTML='<p class="activity-loading">Dokumentasi kegiatan akan segera diperbarui.</p>';return;}
        data.forEach(item=>{
          const figure=document.createElement("figure");
          const img=document.createElement("img");img.src=item.image_url;img.alt=item.title;img.loading="lazy";
          const caption=document.createElement("figcaption");
          const title=document.createElement("b");title.textContent=item.title;
          const desc=document.createElement("span");desc.textContent=item.description;
          caption.append(title,desc);figure.append(img,caption);galleryGrid.append(figure);
        });
      });
  }
}
