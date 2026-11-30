# Wesołe paluszki

Prosta gra po polsku: dziecko liczy wyprostowane palce na dwóch dłoniach i wybiera odpowiedź od 0 do 10. Są podpowiedzi i gwiazdki za poprawne odpowiedzi.

Strona używa HTML, CSS i JavaScript. Nie wymaga instalowania zależności ani budowania.

## Uruchomienie na GitHub Pages

1. Prześlij pliki tego repozytorium do repozytorium na GitHub.
2. Otwórz **Settings → Pages** w repozytorium.
3. W **Build and deployment → Source** wybierz **Deploy from a branch**.
4. Wybierz gałąź zawierającą pliki strony (zwykle `main`) oraz katalog **/ (root)**, następnie kliknij **Save**.
5. Po zakończeniu publikacji GitHub pokaże adres strony w sekcji Pages.

Pliki `index.html`, `game.js`, `logic.mjs` i `.nojekyll` oraz katalog `assets/` muszą znajdować się w katalogu głównym repozytorium. Zdjęcia dłoni są zapisane lokalnie w `assets/hands/`; ich źródła i licencja CC0 są opisane w `assets/hands/SOURCES.txt`. Ścieżki są względne, więc strona działa także pod adresem projektu, np. `https://login.github.io/nazwa-repozytorium/`.

## Podgląd lokalny

W katalogu projektu uruchom `python3 -m http.server 8000`, następnie otwórz `http://localhost:8000`. Serwer jest potrzebny do ładowania modułów JavaScript.
# matematyka

Liczba palców rośnie od 0 do 10, z losowym podziałem między dłońmi. Poprawna odpowiedź w czasie poniżej 3 sekund zwiększa liczbę o 3, poniżej 6 sekund o 2, a wolniejsza o 1. Po błędzie lub podpowiedzi wzrost wynosi 1. Gra zawsze dochodzi do 10, a następnie zaczyna od 0.

Gra nie ma końca. Każde poprawne rozwiązanie daje jedną gwiazdkę; licznik sumuje wszystkie gwiazdki w bieżącej rozgrywce i nie zeruje się po osiągnięciu 10 palców. Odświeżenie strony rozpoczyna nową rozgrywkę.
