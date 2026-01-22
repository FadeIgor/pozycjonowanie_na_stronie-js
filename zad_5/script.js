const btn_red = document.getElementById("btn-red")
const btn_blue = document.getElementById("btn-blue")
const btn_green = document.getElementById("btn-green")
const card1 = document.getElementById("card1")
const card2 = document.getElementById("card2")
const card3 = document.getElementById("card3")

function bringToFront(cardId) {
  // 1. Zresetuj położenie na "stosie" DOM wszystkich kart (np. na 1)
  // 2. Ustaw położenie na "stosie" DOM wybranej karty na wysoki (np. 10)
  card1.style.zIndex = '1'
  card2.style.zIndex = '1'
  card3.style.zIndex = '1'
  if(cardId == 1) card1.style.zIndex = '10';
  else if(cardId == 2) card2.style.zIndex = '10';
  else if(cardId == 3) card3.style.zIndex = '10';
}

btn_blue.addEventListener('click', function(){
  bringToFront(2)
})

btn_red.addEventListener('click', function(){
  bringToFront(1)
})

btn_green.addEventListener('click', function(){
  bringToFront(3)
})


// Zadanie: Przypisz funkcję bringToFront do przycisków używając addEventListener
// np. document.getElementById('btn1').addEventListener(...)
