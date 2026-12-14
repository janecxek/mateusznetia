# CLAUDE.md – twojanetia.com

Przeczytaj ten plik w całości przed każdą zmianą. To jest pamięć projektu: fakty, decyzje, zasady i pułapki. Po większej zmianie zaktualizuj ten plik, czyli sekcję „Dziennik zmian” na dole oraz to, co się zmieniło. Dzięki temu następna sesja wie wszystko.

## 1. Czym jest projekt
- **Właściciel:** strona sprzedażowa **Mateusza Czubaka**, niezależnego **Autoryzowanego Partnera Netii** (przedstawiciel handlowy Netia S.A.). Klient dzwoni, Mateusz sprawdza dostępność pod adresem i sprzedaje internet światłowodowy + TV Netii.
- **Cel strony:** jak najwięcej **telefonów do Mateusza**. Jedyna akcja to `tel:+48887862459` (na telefonach dodatkowo SMS). Formularzy i przycisków „Oddzwonię” nie ma (decyzja klienta).
- **Domena:** twojanetia.com. Obecnie stoi tam stara strona na WordPressie, którą ta strona zastąpi.
- **Technologia:** czysty, statyczny HTML/CSS/JS, bez frameworka, bez builda i bez npm. Działa po otwarciu `index.html` przez serwer HTTP i na GitHub Pages.

## 2. Struktura plików
```
index.html          cała strona (jedna podstrona, sekcje z id)
css/style.css       cały wygląd (zmienne CSS na górze, media queries na dole)
js/main.js          interakcje (menu, modale, przełącznik cen, dobór pakietu, formularze, pas kropek, sticky bar)
js/lenis.min.js     płynny scroll (Lenis, lokalnie – nie podmieniaj na CDN)
js/lenis.css
js/motion-kit.js    animacje pojawiania się (atrybuty data-appear itp.)
img/router-hd.webp        router Netii Wi-Fi (wycięty, przezroczysty)
img/home-lifestyle.webp   zdjęcie para + TV (wygenerowane AI – podpisane „wizualizacja”)
img/lista-kanalow.webp    lista kanałów w wysokiej rozdzielczości (2331×3308, z oficjalnego PDF Netii)
img/fiber.webp            tło światłowodu (używane pomocniczo)
docs/lista-kanalow-netia.pdf  oryginalna lista kanałów Netii (PDF)
img/og-image.jpg          miniaturka linku (1200×630) dla Facebooka/Messengera/WhatsAppa
img/icons/icon-*.png      ikony 48/96/192/512 (granat, białe „n”, kropki Netii)
favicon.ico, apple-touch-icon.png, site.webmanifest
robots.txt, sitemap.xml
```

**SEO:** w `<head>` są canonical, Open Graph, Twitter Card, favicony i JSON-LD (WebSite, Organization, FAQPage). Wszystkie adresy absolutne wskazują na `https://twojanetia.com/` (decyzja właściciela) – także w `robots.txt` i `sitemap.xml`. Miniaturka linku i Google zadziałają w pełni po przepięciu domeny. Zmieniając pytania w FAQ, zmień je też w JSON-LD. Przy większej zmianie treści podbij `<lastmod>` w `sitemap.xml`.

## 3. Kolejność sekcji (psychologia sprzedaży – NIE zmieniaj kolejności bez powodu)

| # | Sekcja (id) | Tło | Cel |
|---|---|---|---|
| 1 | Hero (bez id, na górze) | **jasne** + przesuwający się pas kolorowych kropek Netii | Od razu: „Internet do 2 Gb/s. Abonament 0 zł do 12 mies.”, zielony „Zadzwoń”, pudełko „Router Wi-Fi za darmo” |
| 2 | `#oferty` – Internet + telewizja | **granat** | 3 krótkie karty, w środku **2000 Mb/s – „Polecana · najlepsza cena za prędkość”**; przełącznik „Cena na start / Cena po promocji” |
| 3 | `#pakiety` – Pakiety na każdą kieszeń | jasnoszare | 30 zł (Nowość) i 40 zł |
| 4 | `#doradca` – Mateusz | granat | Zaufanie zaraz po cenach: „Nie wiesz, który pakiet?”, telefon, „Zadzwoń do mnie” – jedna wyśrodkowana kolumna, bez zdjęcia (decyzja klienta) |
| 5 | `#jak` – 3 kroki | białe | Zadzwoń/podaj adres → sprawdzam dostępność → montaż |
| 6 | `#telewizja` | granat | ok. 240 kanałów S/M/L, HD/4K, nagrywanie, Netia GO, HBO Max + Disney+ 25 zł, lista kanałów (modal z zoomem + PDF) |
| 7 | `#dobierz` – dobór pakietu w 2 pytaniach | białe | Wskazuje realny pakiet, animowana cena, „Zadzwoń i zamów ten pakiet” |
| 8 | `#w-cenie` – Co dostajesz | granat | Router, dekoder, Netia GO, Bezpieczny Internet, zdjęcie lifestyle |
| 9 | Dlaczego Netia | białe | Prawdziwe argumenty |
| 10 | `#faq` | jasnoszare | Pytania i odpowiedzi |
| 11 | Końcowe CTA | granat | Zadzwoń (+ SMS na telefonach) |
| 12 | Stopka | ciemna | Pełny drobny druk, dokumenty Netii, dane spółki, polityka prywatności |

Zasada przeplotu: sąsiednie sekcje nigdy nie mają tego samego tła. Ciemne sekcje są granatowe, jasne białe lub jasnoszare.

## 4. Fakty i oferty (PRAWDZIWE – używaj dokładnie, nie wymyślaj)

**Kontakt:**
- **Jedyny telefon:** **+48 887 862 459** (Mateusz Czubak).
- ⛔ **NIGDY nie dodawaj Szymona Czubaka ani numeru 696 499 156** – wyraźne polecenie klienta.

**Internet + TV:** umowa na 24 mies., ceny po rabatach.
1. **1000 Mb/s + 186 kanałów:** 0 zł do 12 mies. (po rabatach), potem **140 zł/mies.** od 13. miesiąca. Router Wi-Fi 6, dekoder w cenie, aplikacje streamingowe za dopłatą.
2. **2000 Mb/s + TV (92 kanały) – POLECANA:** 0 zł przez 6 mies., potem **85 zł/mies.** od 7. miesiąca. Router Wi-Fi 7 (Combo z ONT), dekoder w cenie.
   - ⚠️ Liczba kanałów do potwierdzenia z klientem. Stara strona podawała raz 195, raz 92. Lista kanałów Netii: pakiet S = 93, M = 118, L = 195.
3. **1000 Mb/s + TV (93 kanały):** 0 zł przez 6 mies., potem **70 zł/mies.** od 7. miesiąca. Router Wi-Fi 6, dekoder w cenie.

**Pakiety na każdą kieszeń:**
- **Internet do 300 Mb/s – 30 zł/mies. od pierwszego miesiąca** (NOWOŚĆ). Dostęp do aplikacji Netia GO, router w cenie.
- **Internet do 300 Mb/s + 93 kanały – 40 zł/mies.** W cenie router, dekoder Netia Player i Netia GO. Giganagrywarka (100 h) za 5 zł. HBO Max, Disney+ i SkyShowtime opcjonalnie.
- ⛔ Pakiet za **55 zł** (600 Mb/s + 118 kanałów) został **usunięty na prośbę klienta** – nie przywracaj go.

**Dodatki:**
- HBO Max + Disney+ za 25 zł/mies.
- Bezpieczny Internet: 5 zł Standard, 10 zł Premium, 15 zł Ultra.
- Netia GO: TV na telefonie, tablecie i laptopie.
- Pakiety TV S/M/L, HD/4K, nagrywanie i cofanie.

**Router:** w hero jest hasło **„Router Wi-Fi za darmo”** z dopiskiem „w każdej ofercie · bez dopłat” – tak chce klient. Wi-Fi 7 jest tylko w pakiecie do 2 Gb/s, dlatego pod spodem stoi mała linijka „Wi-Fi 7 w pakiecie do 2 Gb/s”. Formalnie router jest udostępniany na czas umowy w ramach abonamentu. Jeśli klient zechce być w 100% bezpieczny prawnie, bezpieczna wersja to „Router Wi-Fi w cenie”.

**Dlaczego Netia (z oryginalnej strony):**
- polska firma, ponad 30 lat doświadczenia;
- światłowód;
- Laur Konsumenta 2022 i 2023;
- router w każdej ofercie;
- umowy na 12 lub 24 mies.;
- płatności przelewem, bankowością internetową lub poleceniem zapłaty.

**Drobny druk (obowiązkowy, musi zostać kompletny):**
- umowa na 24 okresy rozliczeniowe;
- rabaty za e-fakturę (5 zł) i zgody marketingowe (5 zł) – bez nich cena jest wyższa o 10 zł;
- opłata aktywacyjna: 79 zł za internet i 2 zł za TV;
- po 24 mies. cena rośnie o 10 lub 20 zł, zależnie od oferty;
- 2 Gb/s tylko w technologii PON;
- zasięg tylko w sieci PON/HFC/ETTH;
- „Szybki Internet Max” to tylko nazwa marketingowa;
- strona należy do niezależnego przedstawiciela, nie jest oficjalną stroną Netii;
- dane spółki: Netia SA, ul. Poleczki 13, 02-822 Warszawa, NIP 526-02-05-575, REGON 011566374;
- „Szczegółowe warunki promocji przekaże przedstawiciel przed podpisaniem umowy.”

**Dokumenty (linki w stopce, otwierane w nowej karcie):**
- Regulaminy Netii: https://www.netia.pl/pl/pomoc/informacje-dla-abonentow/regulaminy-i-dokumenty/regulaminy
- Aktualne cenniki: https://www.netia.pl/pl/pomoc/informacje-dla-abonentow/regulaminy-i-dokumenty/cenniki-aktualne
- Dokumentacja: https://www.netia.pl/pl/pomoc/informacje-dla-abonentow/regulaminy-i-dokumenty
- Regulamin świadczenia usług (PDF): https://www.netia.pl/getmedia/7874b1c8-b453-4c1d-b93c-ba3f44128f3a/regulamin-swiadczenia-uslug-netii.pdf
- Regulamin Netia GO (PDF): https://www.netia.pl/getmedia/1da4028a-8f71-4b20-9ec9-38f30c9e6f66/REGULAMIN-SERWISU-NETIA-GO.pdf
- Lista kanałów: `docs/lista-kanalow-netia.pdf` (lokalnie)

**Nigdy nie wymyślaj:**
- opinii, ocen Google, liczby klientów, „najczęściej wybierany”, rabatów, terminów, godzin pracy, maili ani adresów;
- brakujące rzeczy oznaczaj `[do uzupełnienia]`.

## 5. Design system
- **Kolory:**
  - granat Netii `#00283D`, czerń `#0B0D10`, biel `#FFFFFF`, jasne tło `#F5F7FA` / `#F4F6F8`;
  - **JEDYNY kolor akcji: zieleń Netii `#A6CE3A`** (hover `#B8DC55`), tekst na zieleni granatowy `#00283D`;
  - zieleni używaj TYLKO do: przycisków „Zadzwoń” i głównych CTA, znaczka „Polecana” i obramowania polecanej karty, zaznaczeń, sticky bara i tagu „0 zł” przy routerze; nigdy jako dekoracji;
  - cyjan `#00B8C7` tylko jako drobny detal (podkreślenia linków, focus).
- **Kontrast:** tekst ≥ 4,5:1 wszędzie, także na pasie kropek. Szary tekst na jasnym tle nie jaśniejszy niż ok. `#5F6670`.
- **Fonty:** Manrope (Google Fonts) w wagach 400–800. Cena zawsze w Manrope, cyfry tabelaryczne. Body 16–18 px, bez cienkich wag.
- **Przyciski:** pigułki (radius 980px), wysokość 44–52 px, cele dotykowe ≥ 44 px. W widoku świeci (glow/sheen) tylko jeden główny CTA naraz.
- **Pas kropek Netii:**
  - jeden prosty pas po skosie, od prawego górnego rogu hero w dół w lewo, wychodzący za lewą krawędź przy `#pakiety`; chowa się za granatowymi sekcjami, przesuwa się powoli i bez końca (ok. 52 s na pętlę);
  - ⚠️ **Wydajność:** pas jest rysowany RAZ do `<canvas>` jako bezszwowy kafel i wyświetlany jako tło jednego paska animowanego jednym `transform`. **Nie zamieniaj go z powrotem na setki/tysiące elementów SVG/DOM** – wcześniej to lagowało całą stronę.
  - pauzuje poza ekranem i przy ukrytej karcie; przy `prefers-reduced-motion` jest statyczny;
  - nie reaguje na myszkę (decyzja klienta).
- **Ruch:**
  - Lenis smooth scroll;
  - jedna krzywa `cubic-bezier(.22,1,.36,1)`;
  - animuj tylko `transform`/`opacity`;
  - każde otwarcie i zamknięcie (menu, modale, FAQ) animowane;
  - przy `prefers-reduced-motion` brak animacji.

## 6. Interakcje (js/main.js)
- **Przełącznik cen „Cena na start / po promocji”:** liczby płynnie przeliczają się do 140 / 85 / 70 zł.
- **Dobór pakietu (`#dobierz`):** 2 pytania („Internet / Internet + TV”, „1–2 / 3–4 / 5+ osób”) → realny pakiet z cennika (np. 5+ → 2000 Mb/s, Internet 1–2 → 30 zł). Przy pakiecie widać „Powiedz, że chodzi o: …”.
- **Formularzy brak:** formularze i przyciski „Oddzwonię” zostały usunięte na prośbę klienta. Nie dodawaj ich z powrotem bez zgody. Kontakt tylko telefon i SMS.
- **Przycisk w `#doradca`:** „Zadzwoń do mnie” (pierwsza osoba, spójna z resztą tekstów).
- **Modale:** lista kanałów (zoom + link PDF), polityka prywatności. Zamykanie przez ✕, tło i Esc; Lenis jest zatrzymany, gdy modal jest otwarty.
- **Mobile:**
  - menu burger (pełny ekran; link zamyka menu i przewija do sekcji);
  - **sticky bar na dole z JEDNYM przyciskiem „Zadzwoń: 887 862 459”** (decyzja klienta – nie dodawaj tam „Oddzwoń”); pokazuje się po hero, chowa przy końcowym CTA i stopce;
  - przycisk SMS w menu i w sekcji Mateusza: `sms:+48887862459?body=…`.
- **localStorage/sessionStorage:** zawsze w `try/catch` (podgląd w iframe rzuca wyjątki).
- **Wybór tła hero:** parametr `?hero=1..5`; domyślnie `2` (jasne + kropki). To narzędzie testowe – można je usunąć przed produkcją.

## 7. RWD (przetestowane rozmiary – po każdej zmianie sprawdź ponownie)
- **Rozmiary:**
  - telefony pionowo: 320×568, 360×740, 375×667, 390×844, 414×896, 430×932;
  - telefony poziomo: 667×375, 844×390;
  - tablety: 768×1024, 820×1180, 1024×768, 1180×820;
  - komputery: 1280×800, 1440×900, 1920×1080, 2560×1440.
- **Na każdym rozmiarze sprawdź:**
  - brak poziomego scrolla, uciętego tekstu i nachodzenia elementów;
  - nagłówki nie łamią się w środku słowa;
  - cele dotykowe ≥ 44 px;
  - modale mieszczą się lub przewijają;
  - sticky bar nie zasłania treści ani stopki.
- **Zakres zmian:** poprawki mobilne rób w media queries tak, żeby **widok 1440 px się nie zmieniał**. Na szerokich ekranach treść jest wyśrodkowana, max ok. 1240 px.

## 8. Do uzupełnienia przed publikacją (zapytaj właściciela)
1. Opcjonalnie **zdjęcie Mateusza** zamiast kółka „MC” w pigułce w hero. Zdjęcie w `#doradca` zostało usunięte na prośbę klienta – nie przywracaj bez zgody.
2. **Liczba kanałów** w pakiecie 2000 Mb/s (92 / 93 / 195?).
3. **Polityka prywatności:** dane administratora (imię i nazwisko / firma, adres, e-mail), podstawa prawna, okres przechowywania i odbiorcy danych. Obecny tekst to **wzór do weryfikacji**.
4. Opcjonalnie: prawdziwe opinie (np. Google) – tylko prawdziwe, z linkiem do źródła.
5. Zdjęcie `home-lifestyle.webp` jest wygenerowane AI – można podmienić na prawdziwe.

## 9. Jak pracować
- **Podgląd lokalny:** `python -m http.server 8080` w folderze projektu, potem http://localhost:8080/. Nie otwieraj przez `file://` – modale i fetch mogą nie działać.
- **Po każdej zmianie:**
  - odśwież z pominięciem cache;
  - podbij parametr `?v=` przy `css/style.css` i `js/main.js` w `index.html`;
  - sprawdź konsolę (0 błędów);
  - przejrzyj zmienione sekcje na 390 px i 1440 px.
- **Ścieżki obrazków:** zapisuj zawsze w całości (`img/router-hd.webp`), nigdy sklejane z kawałków w JS.
- **Obrazy:** WebP, rozsądny rozmiar (zdjęcia ok. 1600–1920 px, wycięcia ok. 1200 px). Listę kanałów zostaw w wysokiej rozdzielczości, inaczej nazwy są nieczytelne.
- **Teksty:** po polsku, krótko i konkretnie (ludzie nie czytają długich tekstów), bez sloganów-trójek i bez obietnic, których nie ma w ofercie.
- **Commity:** małe, opisowe, po polsku lub angielsku (np. „Oferty: zmiana ceny 2000 Mb/s na 89 zł”).

## 10. Deploy
- **Vercel (obecnie):** repo `janecxek/mateusznetia` jest podpięte do Vercela. Każdy push na `main` sam publikuje nową wersję (ok. 1 min), bez pull requestów – decyzja właściciela. Sprawdzone zmiany wypychaj prosto na `main`.

### GitHub Pages (alternatywa, nieużywana)
- **Repozytorium:** pliki strony w katalogu głównym (root). `index.html` musi być w root.
- **Włączenie Pages:** GitHub → Settings → Pages → Deploy from a branch → `main` / root.
- **Domena twojanetia.com:**
  - dodaj plik `CNAME` z treścią `twojanetia.com` i ustaw domenę w Settings → Pages;
  - u rejestratora ustaw rekordy A na adresy GitHub Pages (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) i CNAME `www` → `<user>.github.io`;
  - włącz „Enforce HTTPS”.
  - ⚠️ Przepięcie DNS wyłączy obecną stronę WordPress – zrób to dopiero po akceptacji klienta.
- **Formularze:** obecnie brak. Gdyby wróciły, GitHub Pages wymaga zewnętrznego backendu.

## Dziennik zmian
- Wersja startowa: finalny projekt z mockupów (hero z v1, wygląd v2, pakiety i dobór z v3), jasne hero z pasem kropek, router w pudełku, przeplot sekcji, RWD na 16 rozmiarach, linki do dokumentów Netii, wzór RODO, sticky bar tylko „Zadzwoń”.
- Usunięte formularze „Oddzwonię” (w `#doradca` i modal) oraz wszystkie przyciski „Oddzwonię / Wolę, żebyś oddzwonił”. „Zadzwoń do Mateusza” → „Zadzwoń do mnie”. Polityka prywatności dostosowana (dane z rozmowy/SMS, podstawa prawna do uzupełnienia). CSS v29, JS v23.
- Deploy: strona działa na Vercelu z automatyczną publikacją z `main` (bez PR).
- Navbar na komputerze (>1100 px): linki wyśrodkowane w pasku (grid 1fr auto 1fr), przycisk z numerem większy i dosunięty do prawej. CSS v30.
- `#doradca`: usunięte zdjęcie/placeholder „MC”, sekcja to jedna wyśrodkowana kolumna (nagłówek, tekst, numer, „Zadzwoń do mnie”). CSS v31.
- SEO: favicon i ikony, miniaturka linku `img/og-image.jpg`, meta OG/Twitter, canonical, JSON-LD (WebSite, Organization, FAQPage), `robots.txt`, `sitemap.xml`, `site.webmanifest`. Adresy na `https://twojanetia.com/`. CSS v32, JS v26.
