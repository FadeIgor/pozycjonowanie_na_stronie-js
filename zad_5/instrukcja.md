# Zadanie Sprawdzające 5: Karty (z-index)

## Cel zadania

Zarządzanie kolejnością wyświetlania nakładających się elementów ("który na wierzchu") za pomocą JS.

## Wymagania

### 1. HTML

- Stwórz 3 nakładające się na siebie divy (Karty) o różnych kolorach.
- Dodaj przyciski (np. "Pokaż czerwoną", "Pokaż niebieską", etc.).

### 2. CSS

- **Kontener**: Ustaw mu odpowiednią wartość position, aby był punktem odniesienia.
- **Karty**:
  - Ustaw im odpowiednią wartość position.
  - Ustaw odpowiednie wartości właściwości, które odpowiedzialne są za przesunięcie elementu dla każdej karty (np. `20px`/`20px`, `60px`/`60px` itd.), tak aby częściowo na siebie nachodziły.
- Pamiętaj, że wysokość kontenera jest już ustawiona na 350px - dostosuj położenie kart tak, aby się w nim mieściły.

### 3. JavaScript

- Kliknięcie przycisku powinno wyciągać dany kolor na sam wierzch.
- Logika: zarządzaj odpowiednio właściwością odpowidzialną za położenie na "stosie" kart.

## Podpowiedzi

- Możesz stworzyć funkcję, która najpierw "resetuje" z-index wszystkich kart, a potem ustawia wybranej odpowiednią wartość tej właściwości.
