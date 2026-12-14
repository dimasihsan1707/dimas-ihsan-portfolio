const ready=window.SUPABASE_URL?.startsWith("https://")&&window.SUPABASE_ANON_KEY&&window.supabase;
const loginView=document.getElementById("loginView"),dash=document.getElementById("dashboardView"),msg=document.getElementById("loginMessage");
let client=null,user=null;
if(ready){
  client=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);
  client.auth.getSession().then(({data})=>{if(data.session)showDashboard(data.session.user);});
}else msg.textContent="Supabase belum dikonfigurasi. Periksa supabase-config.js.";

function showDashboard(u){
  user=u;loginView.hidden=true;dash.hidden=false;
  document.getElementById("adminEmail").textContent=u.email||"";
  loadAssets();loadProjects();loadGallery();
}
document.getElementById("loginForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!client){msg.textContent="Konfigurasi Supabase belum diisi.";return;}
  msg.textContent="Memeriksa akses...";
  const {data,error}=await client.auth.signInWithPassword({
    email:document.getElementById("email").value,
    password:document.getElementById("password").value
  });
  if(error){msg.textContent=error.message;return;}
  showDashboard(data.user);
});
document.getElementById("logout").onclick=async()=>{await client.auth.signOut();location.reload()};

async function uploadPublicFile(file,path){
  if(!file)throw Error("Pilih file terlebih dahulu.");
  const {error}=await client.storage.from("portfolio-media").upload(path,file,{upsert:true,contentType:file.type});
  if(error)throw error;
  return client.storage.from("portfolio-media").getPublicUrl(path).data.publicUrl;
}
async function uploadFile(file,path,kind){
  const publicUrl=await uploadPublicFile(file,path);
  const {error}=await client.from("site_assets").upsert(
    {asset_key:kind,public_url:publicUrl,updated_at:new Date().toISOString()},
    {onConflict:"asset_key"}
  );
  if(error)throw error;
  return publicUrl;
}
async function loadAssets(){
  const {data,error}=await client.from("site_assets").select("*");
  if(error)return;
  const cv=data?.find(x=>x.asset_key==="cv"),a=document.getElementById("cvCurrent");
  if(cv){a.href=cv.public_url;a.textContent="Open currently published CV ↗";}
}
document.getElementById("uploadPhoto").onclick=async()=>{
  const m=document.getElementById("photoMessage");
  try{
    m.textContent="Uploading...";
    const f=document.getElementById("photoFile").files[0];
    const ext=f?.name.split(".").pop()||"jpg";
    await uploadFile(f,"profile/profile-"+Date.now()+"."+ext,"profile_photo");
    m.textContent="Foto profil berhasil dipublikasikan. Refresh halaman utama untuk melihat.";
  }catch(e){m.textContent=e.message;}
};
document.getElementById("uploadCv").onclick=async()=>{
  const m=document.getElementById("cvMessage");
  try{
    m.textContent="Uploading...";
    const f=document.getElementById("cvFile").files[0];
    if(f?.type!=="application/pdf")throw Error("File harus PDF.");
    await uploadFile(f,"documents/cv-"+Date.now()+".pdf","cv");
    m.textContent="CV berhasil dipublikasikan.";loadAssets();
  }catch(e){m.textContent=e.message;}
};

document.getElementById("projectForm").addEventListener("submit",async e=>{
  e.preventDefault();const m=document.getElementById("projectMessage");
  try{
    m.textContent="Saving...";let image_url=null;
    const f=document.getElementById("projectImage").files[0];
    if(f)image_url=await uploadPublicFile(f,"projects/"+Date.now()+"."+f.name.split(".").pop());
    const {error}=await client.from("portfolio_projects").insert({
      title:document.getElementById("projectTitle").value,
      category:document.getElementById("projectCategory").value,
      description:document.getElementById("projectDescription").value,
      image_url,published:true
    });
    if(error)throw error;
    e.target.reset();m.textContent="Project tersimpan.";loadProjects();
  }catch(err){m.textContent=err.message;}
});
async function loadProjects(){
  const box=document.getElementById("projectList");
  const {data,error}=await client.from("portfolio_projects").select("*").order("created_at",{ascending:false});
  if(error){box.textContent=error.message;return;}
  box.innerHTML="<h3>Saved projects</h3>";
  (data||[]).forEach(p=>{
    const row=document.createElement("div");row.className="project-row";
    const title=document.createElement("span");title.textContent=p.title+(p.published?" · Published":" · Draft");
    const del=document.createElement("button");del.textContent="Delete";
    del.onclick=async()=>{if(confirm("Hapus project ini?")){const {error}=await client.from("portfolio_projects").delete().eq("id",p.id);if(error)alert(error.message);loadProjects();}};
    row.append(title,del);box.append(row);
  });
}

/* Professional Activities Gallery */
const galleryForm=document.getElementById("galleryForm");
const galleryMessage=document.getElementById("galleryMessage");
const galleryList=document.getElementById("galleryList");
function resetGalleryForm(){
  galleryForm.reset();document.getElementById("galleryId").value="";
  document.getElementById("galleryOrder").value="1";
  document.getElementById("gallerySave").textContent="Add Activity";
  document.getElementById("galleryCancel").hidden=true;
}
document.getElementById("galleryCancel").onclick=resetGalleryForm;

galleryForm.addEventListener("submit",async e=>{
  e.preventDefault();
  try{
    galleryMessage.textContent="Menyimpan dokumentasi...";
    const id=document.getElementById("galleryId").value;
    const title=document.getElementById("galleryTitle").value.trim();
    const description=document.getElementById("galleryDescription").value.trim();
    const sort_order=Number(document.getElementById("galleryOrder").value)||1;
    const file=document.getElementById("galleryImage").files[0];
    let image_url=null;
    if(file)image_url=await uploadPublicFile(file,"activities/"+Date.now()+"-"+file.name.replace(/[^a-zA-Z0-9._-]/g,"-"));
    if(id){
      const update={title,description,sort_order};
      if(image_url)update.image_url=image_url;
      const {error}=await client.from("portfolio_activities").update(update).eq("id",id);
      if(error)throw error;
      galleryMessage.textContent="Dokumentasi berhasil diperbarui.";
    }else{
      if(!image_url)throw Error("Pilih foto untuk kegiatan baru.");
      const {error}=await client.from("portfolio_activities").insert({title,description,image_url,sort_order,published:true});
      if(error)throw error;
      galleryMessage.textContent="Dokumentasi baru berhasil ditambahkan.";
    }
    resetGalleryForm();loadGallery();
  }catch(err){galleryMessage.textContent=err.message;}
});

async function loadGallery(){
  galleryList.innerHTML="<div class='gallery-empty'>Memuat dokumentasi...</div>";
  const {data,error}=await client.from("portfolio_activities").select("*").order("sort_order",{ascending:true}).order("created_at",{ascending:true});
  if(error){galleryList.innerHTML="<div class='gallery-empty'>"+escapeHtml(error.message)+"</div>";return;}
  galleryList.innerHTML="";
  if(!data?.length){galleryList.innerHTML="<div class='gallery-empty'>Belum ada dokumentasi. Tambahkan foto kegiatan pertama melalui form di atas.</div>";return;}
  data.forEach(item=>{
    const row=document.createElement("article");row.className="gallery-admin-item";
    const img=document.createElement("img");img.src=item.image_url;img.alt=item.title;
    const info=document.createElement("div");
    const title=document.createElement("h3");title.textContent=item.title;
    const desc=document.createElement("p");desc.textContent=item.description;
    const status=document.createElement("small");status.textContent=(item.published?"PUBLISHED":"UNPUBLISHED")+" · URUTAN "+item.sort_order;
    info.append(title,desc,status);
    const actions=document.createElement("div");actions.className="gallery-admin-actions";
    const edit=document.createElement("button");edit.textContent="Edit";edit.className="primary";
    edit.onclick=()=>{
      document.getElementById("galleryId").value=item.id;
      document.getElementById("galleryTitle").value=item.title;
      document.getElementById("galleryDescription").value=item.description;
      document.getElementById("galleryOrder").value=item.sort_order;
      document.getElementById("gallerySave").textContent="Save Changes";
      document.getElementById("galleryCancel").hidden=false;
      galleryMessage.textContent="Mode edit: pilih foto baru hanya jika ingin mengganti foto lama.";
      galleryForm.scrollIntoView({behavior:"smooth",block:"center"});
    };
    const toggle=document.createElement("button");toggle.textContent=item.published?"Unpublish":"Publish";
    toggle.onclick=async()=>{
      const {error}=await client.from("portfolio_activities").update({published:!item.published}).eq("id",item.id);
      if(error)alert(error.message);loadGallery();
    };
    const del=document.createElement("button");del.textContent="Delete";del.className="danger";
    del.onclick=async()=>{
      if(!confirm("Hapus dokumentasi '"+item.title+"'?"))return;
      const {error}=await client.from("portfolio_activities").delete().eq("id",item.id);
      if(error)alert(error.message);loadGallery();
    };
    actions.append(edit,toggle,del);row.append(img,info,actions);galleryList.append(row);
  });
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
