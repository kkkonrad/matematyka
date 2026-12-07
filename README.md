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

Zadania są losowe: poziom 1 obejmuje 1–5 palców, poziom 2: 4–7, poziom 3: 5–10. Podział między dłońmi również jest losowy. Awans wymaga 6 punktów nauki: odpowiedź poniżej 3 sekund daje 3, poniżej 6 sekund daje 2, wolniejsza daje 1. Błąd lub podpowiedź nie daje punktów awansu, ale poprawne rozwiązanie nadal daje gwiazdkę. Poziom 3 trwa bez końca.

Gra trwa do zdobycia 100 gwiazdek. Każde poprawne rozwiązanie daje jedną gwiazdkę; licznik sumuje wszystkie gwiazdki w bieżącej rozgrywce i nie zeruje się po osiągnięciu 10 palców. Odświeżenie strony rozpoczyna nową rozgrywkę.

Po zdobyciu 100 gwiazdek pojawiają się fajerwerki i gratulacje. Przycisk „Jeszcze raz” zeruje gwiazdki i rozpoczyna grę od poziomu 1.

Na poziomie 3 co trzecie zadanie pochodzi losowo z poziomu 1 (1–5) albo 2 (4–7). Pozostałe zadania mają zakres 5–10. Licznik tych zadań zaczyna się przy wejściu na poziom 3 i zeruje przy restarcie gry.

Liczba palców nie powtarza się z żadnego z trzech ostatnich zadań. Historia jest zachowana przy zmianie poziomu i zerowana przy rozpoczęciu nowej gry.

## Pary do 10

`pary.html` to druga gra, dostosowana do ekranu iPada. Plansza 10 × 10 zawiera liczby 1–9 ułożone losowo z 50 par dających 10. Wybierz dwa pola: poprawna para znika, a pozostałe liczby w tych kolumnach przesuwają się do góry. Błędna para zostaje. Gra kończy się po usunięciu wszystkich liczb; „Jeszcze raz” losuje nową planszę. Do publikacji prześlij także `pary.js` i `pary-logic.mjs`.

Trafiona para znika z krótką animacją. W czasie animacji kolejne wybory są zablokowane; ustawienie ograniczenia ruchu wyłącza efekt.

Na początkowej planszy jednakowe cyfry nie sąsiadują w pionie ani poziomie. Po przesunięciu klocków mogą się zetknąć.
