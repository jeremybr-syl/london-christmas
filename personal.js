(() => {
"use strict";
const KEY="london-bricks-2026-public-v1", FORMAT="londres-carnet-personnalise", LIMIT=2100000, PHOTO_LIMIT=180000;
const TYPES=["Visite","LEGO","Cinéma","Restauration","Shopping","Balade","Autre"];
const blank=()=>({day:0,done:{},booked:{},notes:{},foodFav:{},hidden:{},places:[]});
const clip=(v,n)=>typeof v==="string"?v.slice(0,n):"";
const isObj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const safeId=x=>typeof x==="string"&&/^[a-zA-Z0-9_-]{1,70}$/.test(x);
const photoOK=x=>typeof x==="string"&&x.length<=PHOTO_LIMIT&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(x);
function clean(raw,strict=false){
 if(!isObj(raw))throw Error("Le carnet ne contient pas de programme valide.");
 const result=blank();
 result.day=Number.isInteger(raw.day)?Math.max(0,Math.min(9,raw.day)):0;
 function copyMap(key,regex,strings=false){
   const value=raw[key];
   if(!isObj(value))return;
   for(const [k,v] of Object.entries(value)){
     if(!regex.test(k)||["__proto__","constructor","prototype"].includes(k))continue;
     if(strings){if(typeof v==="string")result[key][k]=clip(v,8000)}
     else if(v===true)result[key][k]=true;
   }
 }
 copyMap("done",/^[0-9]-[0-2]$/);copyMap("hidden",/^[0-9]-[0-2]$/);copyMap("notes",/^[0-9]$/,true);
 copyMap("booked",/^[a-zA-Z0-9_-]{1,70}$/);copyMap("foodFav",/^[a-zA-Z0-9_-]{1,70}$/);
 if(Array.isArray(raw.places)){
  if(strict&&raw.places.length>100)throw Error("Ce fichier contient plus de 100 lieux.");
  const ids=new Set();
  for(const p of raw.places.slice(0,100)){
   if(!isObj(p)||!safeId(p.id)||ids.has(p.id)||typeof p.name!=="string"||!p.name.trim()){if(strict)throw Error("Un lieu du fichier est invalide.");continue}
   if(p.photo&&!photoOK(p.photo)&&strict)throw Error("Une photo du fichier est invalide ou trop volumineuse.");
   ids.add(p.id);
   result.places.push({id:p.id,name:clip(p.name.trim(),120),category:TYPES.includes(p.category)?p.category:"Autre",day:/^(19|2[0-8])$/.test(String(p.day))?String(p.day):"later",time:typeof p.time==="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(p.time)?p.time:"",address:clip(p.address,350),notes:clip(p.notes,3000),photo:photoOK(p.photo)?p.photo:"",done:p.done===true});
  }
 }
 return result;
}
function persist(s){const json=JSON.stringify(s);if(json.length>LIMIT)throw Error("Espace du carnet presque plein. Exportez votre carnet puis supprimez quelques photos.");try{localStorage.setItem(KEY,json)}catch{throw Error("Enregistrement impossible : stockage local plein ou bloqué. Exportez votre carnet avant de quitter cette page.")}}
function load(){try{return clean(JSON.parse(localStorage.getItem(KEY)||"{}"))}catch{return blank()}}
function serialize(s){return JSON.stringify({format:FORMAT,version:1,exportedAt:new Date().toISOString(),programme:clean(s)},null,2)}
function parse(s){if(typeof s!=="string"||s.length>LIMIT+350000)throw Error("Fichier trop volumineux.");let data;try{data=JSON.parse(s)}catch{throw Error("Ce fichier n’est pas un JSON valide. Sélectionnez un export du carnet.")}if(data?.format!==FORMAT||data.version!==1||!isObj(data.programme)||!Array.isArray(data.programme.places))throw Error("Ce fichier n’est pas un export compatible de Londres.");const cleanData=clean(data.programme,true);if(JSON.stringify(cleanData).length>LIMIT)throw Error("Ce carnet dépasse la capacité de stockage prévue.");return cleanData}
async function resizeImage(file){
 if(!file||!file.type.startsWith("image/"))throw Error("Choisissez une image JPEG, PNG ou autre format reconnu par votre appareil.");
 if(file.size>30*1024*1024)throw Error("La photo doit faire moins de 30 Mo.");
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error("Format d’image non pris en charge. Essayez JPEG ou PNG."));img.src=url;});
  const canvas=document.createElement("canvas");let max=900;
  for(let n=0;n<6;n++){
   const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const out=canvas.toDataURL("image/jpeg",.76-n*.045);
   if(photoOK(out))return out;
   max*=.76;
  }
  throw Error("Impossible de réduire cette image. Choisissez une photo plus légère.");
 }finally{URL.revokeObjectURL(url)}
}
window.Personal={KEY,TYPES,LIMIT,PHOTO_LIMIT,blank,clean,persist,load,serialize,parse,resizeImage,photoOK};
})();
