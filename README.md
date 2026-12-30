# Delta Green PL: kompendia systemu

Moduł do Foundry VTT 14, który tłumaczy na polski kompendia systemu [Delta Green](https://github.com/deltagreen-foundryvtt/delta-green-foundry-vtt-system) 2.0.1.

Tłumaczy broń palną, pancerz, broń do walki wręcz, 1001 gotowych Agentów oraz tabele i makro generatora kryptonimów operacji.

## Instalacja
1. W Foundry otwórz Add-on Modules, a potem Install Module.
2. W polu Manifest URL wklej: `https://github.com/delgar89/delta-green-system-pl/releases/latest/download/module.json`
3. Włącz w świecie ten moduł oraz [Babele](https://foundryvtt.com/packages/babele).
4. Ustaw w Foundry język polski.

Interfejs systemu (karta Agenta, okna i komunikaty) nie jest częścią tego modułu. Jego tłumaczenie należy do samego systemu.

## Jak to działa
Moduł nie dodaje osobnych kompendiów. Babele pokazuje polskie teksty w oryginalnych kompendiach systemu, więc liczby, ikony i odnośniki pochodzą zawsze z systemu. Przedmioty i Agenci skopiowani do świata przed włączeniem modułu zostają po angielsku.

Atak `Unarmed Attack` celowo zachowuje angielską nazwę, bo system wyszukuje go po niej przy tworzeniu postaci.

## Kryptonimy operacji
Kryptonim losuje makro „Wylosuj kryptonim operacji” z kompendium systemu albo polecenie `/operacja` na czacie. Generator odmienia słowa, na przykład „Czerwona Mgła” albo „Szept Cienia”.

## Dla osób rozwijających moduł
Angielskie źródła są w `lang/en/compendium`, a tłumaczenia w `lang/pl/compendium`. Kontrola: `node narzedzia/sprawdz.mjs`. Po opublikowaniu wydania z tagiem, na przykład `v0.1`, automat dołącza `module.zip` i `module.json`.

## Prawa
To nieoficjalny, darmowy projekt fanowski.

Delta Green jest znakiem towarowym i własnością Delta Green Partnership. Angielskie teksty pochodzą z systemu Delta Green dla Foundry VTT, którego licencja jest w pliku `LICENSE-system.txt`.
