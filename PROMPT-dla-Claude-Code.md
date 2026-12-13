# Prompt startowy dla Claude Code (wklej w pierwszej wiadomości)

Rozpakowałem projekt strony twojanetia.com do tego folderu. Zanim cokolwiek zrobisz, przeczytaj w całości `CLAUDE.md` i `README.md`. Są tam fakty o ofercie, zasady designu, decyzje klienta, rzeczy zakazane (np. nigdy nie dodawaj Szymona Czubaka ani numeru 696 499 156), pułapki wydajności (pas kropek) i lista rzeczy do uzupełnienia.

Zadania na start:
1. Uruchom lokalny podgląd (`python -m http.server 8080`) i sprawdź, czy strona działa: konsola bez błędów, wszystkie obrazki i `docs/lista-kanalow-netia.pdf` się ładują.
2. Zainicjuj repozytorium git i dodaj sensowny `.gitignore` (np. `.DS_Store`, `Thumbs.db`, `node_modules/`, `.vscode/`). Zrób pierwszy commit „Initial: twojanetia.com – strona partnera Netii”.
3. Zapytaj mnie o nazwę repozytorium i o to, czy ma być prywatne, czy publiczne. Potem utwórz je na GitHubie przez `gh repo create` i wypchnij `main`.
4. Włącz GitHub Pages (branch `main`, root) i podaj mi link do podglądu. **Nie** dodawaj jeszcze pliku `CNAME` i **nie** ruszaj DNS domeny twojanetia.com, dopóki nie powiem, bo to wyłączy obecną stronę WordPress.
5. Na koniec wypisz krótko, co jeszcze trzeba uzupełnić przed publikacją (lista w CLAUDE.md, punkt 8), i zaproponuj, jak podłączyć formularze „Oddzwonię”: porównaj 2–3 opcje (np. Formspree, Web3Forms, własny endpoint) z plusami i minusami. Niczego nie podłączaj bez mojej zgody.

Zasady na każdą przyszłą zmianę:
- Trzymaj się `CLAUDE.md`:
  - jeden kolor akcji (zieleń Netii `#A6CE3A`) tylko na CTA;
  - przeplot jasnych i granatowych sekcji;
  - prawdziwe ceny i warunki;
  - kompletny drobny druk.
- Nie wymyślaj żadnych faktów, cen, opinii, ocen ani godzin. Brakujące rzeczy oznaczaj `[do uzupełnienia]` i pytaj mnie.
- Po każdej zmianie:
  - podbij `?v=` przy CSS i JS;
  - sprawdź konsolę;
  - sprawdź RWD na 390, 768, 1024 i 1440 px (pełna lista rozmiarów jest w CLAUDE.md, punkt 7);
  - nie zmieniaj widoku 1440 px przy poprawkach mobilnych.
- Animacje tylko na `transform`/`opacity`, z obsługą `prefers-reduced-motion`. Pasa kropek nie zamieniaj na tysiące elementów DOM.
- Teksty po polsku, krótko i konkretnie.
- Rób małe commity z opisem i wypychaj je dopiero, gdy zmiana jest sprawdzona.
- Po większej zmianie dopisz ją do „Dziennika zmian” w `CLAUDE.md`.
- Gdy coś jest niejasne albo nieodwracalne (DNS, publikacja, usuwanie sekcji, zmiana cen), najpierw zapytaj.
