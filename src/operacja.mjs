// Generator polskich kryptonimów operacji.
// Rzeczownik: rodzaj (m, f, n, p = liczba mnoga) i dopełniacz. Klucze to wyniki polskiej tabeli rzeczowników.
export const NOUNS=Object.fromEntries(`
As m Asa|Egida f Egidy|Anioł m Anioła|Kowadło n Kowadła|Łucznik m Łucznika|Azymut m Azymutu|Mecz m Meczu|Dzwony p Dzwonów
Gałąź f Gałęzi|Oddech m Oddechu|Klamra f Klamry|Brzęk m Brzęku|Zamek m Zamku|Szansa f Szansy|Kobra f Kobry|Korona f Korony
Oszołomienie n Oszołomienia|Pączek m Pączka|Sen m Snu|Napęd m Napędu|Silnik m Silnika|Wymiana f Wymiany|Ekspres m Ekspresu
Oko n Oka|Błysk m Błysku|Kuźnia f Kuźni|Mróz m Mrozu|Bruzda f Bruzdy|Brama f Bramy|Lodowiec m Lodowca|Chwała f Chwały
Gryf m Gryfa|Młot m Młota|Żniwa p Żniw|Kapelusz m Kapelusza|Obręcz f Obręczy|Miód m Miodu|Horyzont m Horyzontu|Szakal m Szakala
Klejnot m Klejnotu|Szafa_grająca f Szafy_grającej|Węzeł m Węzła|Zwornik m Zwornika|Rycerz m Rycerza|Winda f Windy|Linia f Linii
Światło n Światła|Lotos m Lotosu|Mila f Mili|Mgła f Mgły|Mangusta f Mangusty|Księżyc m Księżyca|Mozaika f Mozaiki|Góra f Góry
Nikiel m Niklu|Noc f Nocy|Nimb m Nimbu|Samorodek m Samorodka|Oktawa f Oktawy|Odyseja f Odysei|Pałac m Pałacu|Paladyn m Paladyna
Rura f Rury|Gracz m Gracza|Kwarc m Kwarcu|Wyprawa f Wyprawy|Deszcz m Deszczu|Zasięg m Zasięgu|Przejażdżka f Przejażdżki
Pierścień m Pierścienia|Safari n Safari|Wartownik m Wartownika|Cień m Cienia|Tarcza f Tarczy|Syrena f Syreny|Pałkarz m Pałkarza
Dym m Dymu|Sonet m Sonetu|Iskra f Iskry|Gwiazda f Gwiazdy|Spojrzenie n Spojrzenia|Burza f Burzy|Nieznajomy m Nieznajomego
Lato n Lata|Zamiana f Zamiany|Miecz m Miecza|Talizman m Talizmanu|Łzy p Łez|Cierń m Ciernia|Tron m Tronu|Podróż f Podróży
Grom m Gromu|Impuls m Impulsu|Woźny m Woźnego|Awangarda f Awangardy|Przedsięwzięcie n Przedsięwzięcia|Wizja f Wizji|Głos m Głosu
Warta f Warty|Szept m Szeptu`.trim().split(/[|\n]/).map(row=>{
  const [word,gender,genitive]=row.trim().split(' ').map(x=>x.replace('_',' '));
  return [word,{gender,genitive}];
}));
// Tabele są szukane po identyfikatorze, więc ich nazwy mogą być polskie.
const TABLES={'':'i2KHsJlagC3QpcsW',Color:'z1U4mer6RZi2XE9J',Adjective:'E5pMC6z88h7oJb9n',Noun:'uSLhMbKn4GRvCcPd',Phonetic:'hHTKKvSi4BJzBw25'};
export const MODES={'Kolor i rzeczownik':'Color','Przymiotnik i rzeczownik':'Adjective','Dwa rzeczowniki':'Noun','Rzeczownik i hasło fonetyczne':'Phonetic',
  'Color-Noun':'Color','Adjective-Noun':'Adjective','Noun-Noun':'Noun','Phonetic-Noun':'Phonetic'};
const title=s=>s.replace(/(^| )(\p{L})/gu,(_,a,b)=>a+b.toUpperCase());
// Przymiotnik w mianowniku rodzaju męskiego → forma zgodna z rzeczownikiem.
export function agree(word,gender){
  if(gender==='m')return word;
  const end=gender==='f'?'a':'e';
  if(word.endsWith('ni'))return word+end;
  if(word.endsWith('i')&&end==='e')return word+'e';
  return word.slice(0,-1)+end;
}
export function compose(type,first,second){
  const noun=NOUNS[second];
  if(!noun)throw Error('Brak odmiany rzeczownika: '+second);
  if(type==='Color'||type==='Adjective')return title(agree(first,noun.gender)+' '+second);
  // „Siren Express” to po polsku „Ekspres Syreny”: człon główny, potem dopełniacz.
  if(type==='Noun'){
    if(!NOUNS[first])throw Error('Brak odmiany rzeczownika: '+first);
    return title(second+' '+NOUNS[first].genitive);
  }
  return title(second+' '+first);
}
export async function generate(){
  const tables=await game.packs.get('deltagreen.operation-code-name-generator-tables')?.getDocuments();
  async function draw(type){
    const t=tables?.find(x=>x._id===TABLES[type]);
    if(!t)throw Error('Nie znaleziono tabeli generatora kryptonimów.');
    const result=(await t.roll()).results[0];
    const value=(result?.description||result?.text||'').trim();
    if(!/^[\p{L} -]+$/u.test(value))throw Error('Nieprawidłowy wynik tabeli kryptonimów.');
    return value;
  }
  const mode=await draw('');
  if(!Object.hasOwn(MODES,mode))throw Error('Nieznany układ kryptonimu.');
  const type=MODES[mode],first=await draw(type);
  let second=await draw('Noun');
  for(let i=0;i<5&&first===second;i++)second=await draw('Noun');
  return ChatMessage.create({flavor:'Operacja „'+compose(type,first,second)+'”'});
}
