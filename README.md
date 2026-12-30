# Polskie tłumaczenie kompendiów systemu Delta Green
![GitHub Downloads (all assets, latest release)](https://img.shields.io/github/downloads/delgar89/delta-green-system-pl/latest/total)
![GitHub Release](https://img.shields.io/github/v/release/delgar89/delta-green-system-pl)

Moduł zawiera kompletne spolszczenie kompendiów dołączonych do systemu **[Delta Green](https://github.com/deltagreen-foundryvtt/delta-green-foundry-vtt-system)** dla Foundry VTT.  
Przekład obejmuje broń palną, pancerz, broń do walki wręcz, 1001 gotowych Agentów oraz tabele i makro generatora kryptonimów operacji.

Moduł dodaje również polecenie `/operacja`, które losuje na czacie polski kryptonim z poprawną odmianą, na przykład „Czerwona Mgła” albo „Szept Cienia”.

## Status tłumaczenia
* **Kompendia systemu:** 100% ukończone
* **Core (interfejs i mechanika systemu):** poza tym modułem, tłumaczenie jest częścią samego systemu

## Kompatybilność
* **System gry:** `deltagreen` v2.0.1
* **Foundry VTT:** v14
* **Wymagany moduł:** [Babele](https://foundryvtt.com/packages/babele) v2.9.0+

## Instalacja
1. W Foundry otwórz Add-on Modules, a potem Install Module.
2. W polu Manifest URL wklej: `https://github.com/delgar89/delta-green-system-pl/releases/latest/download/module.json`
3. Włącz w świecie ten moduł oraz [Babele](https://foundryvtt.com/packages/babele).
4. Ustaw w Foundry język polski.

## Polecany moduł
* [Polska wersja Foundry (Core)](https://foundryvtt.com/packages/PolishCore): polski interfejs samego Foundry VTT, [repozytorium](https://github.com/Lioheart/pl-core)

## Inne moduły wspierane przez autora
* [Polska wersja D&D 5e / 5.5e](https://foundryvtt.com/packages/dnd5e_pl): polskie tłumaczenie systemu D&D i kompendiów SRD, [repozytorium](https://github.com/Lioheart/lang-pl-dnd5)

## Jak to działa
Moduł nie dodaje osobnych kompendiów. Babele pokazuje polskie teksty w oryginalnych kompendiach systemu, więc liczby, ikony i odnośniki pochodzą zawsze z systemu. Przedmioty i Agenci skopiowani do świata przed włączeniem modułu zostają po angielsku.

Atak `Unarmed Attack` celowo zachowuje angielską nazwę, bo system wyszukuje go po niej przy tworzeniu postaci.

## Kryptonimy operacji
Kryptonim losuje makro „Wylosuj kryptonim operacji” z kompendium systemu albo polecenie `/operacja` na czacie.

## Dla osób rozwijających moduł
Angielskie źródła są w `lang/en/compendium`, a tłumaczenia w `lang/pl/compendium`. Kontrola: `node narzedzia/sprawdz.mjs`. Po opublikowaniu wydania z tagiem, na przykład `v0.1`, automat dołącza `module.zip` i `module.json`.

## Prawa
To nieoficjalny, darmowy projekt fanowski.

Delta Green jest znakiem towarowym i własnością Delta Green Partnership. Angielskie teksty pochodzą z systemu Delta Green dla Foundry VTT, którego licencja jest w pliku `LICENSE-system.txt`.
