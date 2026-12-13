# twojanetia.com

Strona sprzedażowa Mateusza Czubaka, Autoryzowanego Partnera Netii: internet światłowodowy i telewizja Netii. Celem strony jest telefon do doradcy.

## Szybki start
```bash
python -m http.server 8080
# otwórz http://localhost:8080/
```
Strona jest w pełni statyczna (HTML/CSS/JS) i nie wymaga instalacji ani builda.

## Struktura
- `index.html`: cała strona
- `css/style.css`: wygląd
- `js/main.js`: interakcje
- `js/lenis.*`, `js/motion-kit.js`: płynny scroll i animacje
- `img/`: router, zdjęcie lifestyle (AI, podpisane jako wizualizacja), lista kanałów, tło
- `docs/lista-kanalow-netia.pdf`: oficjalna lista kanałów Netii

## Najważniejsze
Wszystkie fakty, oferty, zasady designu, decyzje i rzeczy do uzupełnienia są w **[CLAUDE.md](CLAUDE.md)**. Przeczytaj go przed zmianami.

## Do uzupełnienia przed publikacją
1. Zdjęcie Mateusza (zamiast „MC”).
2. Czas oddzwonienia w komunikacie formularza.
3. Liczba kanałów w pakiecie 2000 Mb/s.
4. Dane administratora w polityce prywatności i zgodzie (tekst jest wzorem do weryfikacji).
5. Backend formularzy „Oddzwonię”. Na razie to demo i formularze niczego nie wysyłają.

## Deploy
GitHub Pages: Settings → Pages → `main` / root. Domena i DNS są opisane w CLAUDE.md, punkt 10.
