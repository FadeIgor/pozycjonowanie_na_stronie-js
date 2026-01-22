# Zadanie Sprawdzające 3: Pasek boczny (Sidebar)

## Cel zadania

Stworzyć menu boczne, które wysuwa się z lewej strony ekranu po kliknięciu przycisku.

## Wymagania

### 1. HTML

- Stwórz menu boczne (`nav` lub `aside`) z kilkoma linkami.
- Dodaj przycisk "Menu" (tzw. hamburger).
- Dodaj główną treść strony.

### 2. CSS

- Pasek boczny musi mieć odpowiednią wartość position.
- Wymiary: wysokość `100%`, szerokość np. `250px`.
- Pozycja startowa: `left: -250px` (schowany poza ekranem).
- Po dodaniu klasy `.open`: `left: 0` (widoczny).
- Dodaj `transition: left 0.3s` dla płynnego animowania.

### 3. JavaScript

- Kliknięcie w przycisk "Menu" powinno dodawać/usuwać klasę `open` dla paska bocznego.

## Podpowiedzi

- Użyj `classList.toggle`.
- Pamiętaj, że `top` powinien być ustawiony na `0` lub wysokość nagłówka, jeśli taki istnieje.
