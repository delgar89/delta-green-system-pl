// Konwertery Babele. Podmieniają tylko teksty w kopii dokumentu, liczby i identyfikatory zostają bez zmian.
const FIELDS={description:'description',ammo:'ammo',range:'range',handlerNotes:'handlerNotes',relationship:'relationship',disorder:'disorder'};
const text=(o,k,v)=>{if(typeof o?.[k]==='string'&&typeof v==='string'&&v.trim())o[k]=v;};
const each=(data,tr,change,alt)=>!Array.isArray(data)||!tr?data:data.map(d=>{
  const key=[d?._id,d?.id,alt&&d?.[alt]].find(k=>k&&Object.hasOwn(tr,k));
  if(!key)return d;
  const copy=structuredClone(d);
  change(copy,tr[key]);
  return copy;
});
export default {
  dgSystemPlItems:(data,tr)=>each(data,tr,(o,v)=>{
    // System szuka tego ataku po angielskiej nazwie, gdy tworzy nową postać.
    if(o.name!=='Unarmed Attack')text(o,'name',v.name);
    for(const [k,f] of Object.entries(FIELDS))text(o.system,f,v[k]);
  }),
  dgSystemPlNamed:(data,tr)=>each(data,tr,(o,v)=>text(o,'name',v),'name'),
  dgSystemPlResults:(data,tr)=>each(data,tr,(o,v)=>text(o,Object.hasOwn(o,'description')?'description':'text',v)),
  dgSystemPlTokenName:(data,tr)=>typeof tr==='string'&&tr.trim()?tr:data
};
