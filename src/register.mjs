import converters from './konwertery.mjs';
import {generate} from './operacja.mjs';
const id='delta-green-system-pl';
Hooks.once('babele.init',api=>{
  if(game.system.id!=='deltagreen')return;
  api.registerConverters(converters);
  api.register({module:id,lang:'pl',dir:'lang/pl/compendium'});
});
Hooks.once('ready',()=>{
  if(game.system.id!=='deltagreen'||game.i18n.lang!=='pl')return;
  game.modules.get(id).api={operacja:generate};
  // System rozpoznaje ten atak po angielskiej nazwie albo po fladze. Jeden zapis ustawia polską nazwę razem z flagą,
  // więc system nie doda drugiego ataku.
  const rename=(actor,items,userId)=>{
    if(userId!==game.user.id||actor?.type!=='agent'||actor.pack)return;
    const updates=items.filter(i=>i.name==='Unarmed Attack')
      .map(i=>({_id:i.id,name:'Atak bez broni',flags:{deltagreen:{SystemName:'unarmed-attack'}}}));
    if(updates.length)actor.updateEmbeddedDocuments('Item',updates).catch(e=>console.error(e));
  };
  Hooks.on('createActor',(actor,_options,userId)=>rename(actor,[...actor.items],userId));
  Hooks.on('createItem',(item,_options,userId)=>rename(item.actor,[item],userId));
  Hooks.on('chatMessage',(_log,msg)=>{
    if(typeof msg!=='string'||msg.trim().toLowerCase()!=='/operacja')return;
    generate().catch(e=>ui.notifications.error(e.message));
    return false;
  });
});
