// Kontrola modułu przed wydaniem. Uruchom w głównym folderze repozytorium: node narzedzia/sprawdz.mjs
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>JSON.parse(readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const m=read('module.json'),id='delta-green-system-pl',pl='lang/pl/compendium/',en='lang/en/compendium/';
assert.equal(m.id,id);
for(const f of [...m.esmodules])assert(existsSync(f),'Brak pliku '+f);
const hooks={},conv={};
globalThis.Hooks={once:(k,f)=>hooks[k]=f,on:(k,f)=>hooks[k]=f};
globalThis.game={system:{id:'deltagreen'},i18n:{lang:'pl'},user:{isGM:true},modules:new Map([[id,{}]])};
await import(new URL('../'+m.esmodules[0],import.meta.url));
let dir;hooks['babele.init']({registerConverters:x=>Object.assign(conv,x),register:x=>dir=x.dir});hooks.ready();
assert.equal(dir+'/',pl);assert.equal(typeof game.modules.get(id).api.operacja,'function');
// Każdy polski wpis ma angielski odpowiednik, a kody odnośników i rzutów są te same.
const codes=s=>(s.match(/@\w+\[[^\]]*\]|\[\[.*?\]\]/gs)??[]).sort().join('\n');
let texts=0;const bad=[];
function walk(a,b,path){
  // System szuka tego ataku po angielskiej nazwie, gdy tworzy nową postać.
  if(a?.name==='Unarmed Attack'&&(b?.name??a.name)!==a.name)bad.push(path+' nie tłumacz nazwy Unarmed Attack');
  if(typeof b==='string'){
    texts++;
    if(typeof a!=='string')bad.push(path+' brak w EN');
    else if(!b.trim())bad.push(path+' puste');
    else if(codes(a)!==codes(b))bad.push(path+' inne kody');
  }else for(const k of Object.keys(b))walk(a?.[k],b[k],path+'/'+k);
}
const files=readdirSync(pl);
assert(files.length&&readdirSync('lang',{recursive:true}).every(f=>!f.endsWith('.json')||/[\\/]deltagreen\.[^\\/]+$/.test(f)),'tylko kompendia systemu');
for(const f of readdirSync(en))read(en+f);
for(const f of files){
  assert(existsSync(en+f),'Brak lang/en dla '+f);
  const a=read(en+f),b=read(pl+f);
  for(const v of Object.values(b.mapping??{}))if(v?.converter)assert.equal(typeof conv[v.converter],'function',f+' '+v.converter);
  // Polecenie makra jest celowo inne niż w systemie.
  for(const [k,v] of Object.entries(b.entries)){delete v.command;walk(a.entries[k],v,f+'/'+k);}
}
assert.deepEqual(bad,[]);
// Generator kryptonimów zna odmianę każdego rzeczownika z tabeli.
const {NOUNS,compose}=await import('../src/operacja.mjs'),t=f=>read(f+'deltagreen.operation-code-name-generator-tables.json').entries;
const noun='uSLhMbKn4GRvCcPd';
const nouns=Object.values({...t(en)[noun].results,...t(pl)[noun].results});
for(const n of nouns)assert(NOUNS[n],'Brak odmiany: '+n);
assert.equal(compose('Adjective','Spalony','Chwała'),'Spalona Chwała');
console.log('OK:',files.length,'polskich plików,',readdirSync(en).length,'angielskich,',texts,'tekstów,',nouns.length,'rzeczowników generatora');
