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
  Hooks.on('chatMessage',(_log,msg)=>{
    if(typeof msg!=='string'||msg.trim().toLowerCase()!=='/operacja')return;
    generate().catch(e=>ui.notifications.error(e.message));
    return false;
  });
});
