let player = {
    name : 'Vedant',
    chips : 300
}
let cards = []
let sum = 0
let hasBlackjack = false
let isAlive = false
let message = ""
let msgEl = document.getElementById("msg")
let sumEl = document.getElementById("sum")
let cardsEl = document.getElementById("cards")

let playerEl = document.getElementById("player-el")

playerEl.textContent = player.name + " : $" + player.chips

function getRandomCard(){
    let r = Math.floor(Math.random() * 13) + 1
    if(r == 1){
        return 11
    } else if(r == 12 || r == 13 || r == 11){
        return 10
    } return r
}

function startGame(){
    if(sum == 0){
        isAlive = true
        let fc = getRandomCard()
        let sc = getRandomCard()
        cards.push(fc)
        cards.push(sc)
        sum = fc + sc
        renderGame()
    }
    if(sum > 21){
        isAlive = true
        cards = []
        let fc = getRandomCard()
        let sc = getRandomCard()
        cards.push(fc)
        cards.push(sc)
        sum = fc + sc
        renderGame()
    }
}

function renderGame(){
    sumEl.textContent = 'Sum: ' + sum
    cardsEl.textContent = 'Cards: '
    for(let i = 0; i < cards.length; i++){
        cardsEl.textContent += cards[i] + ' '
    }
    if(sum < 21){
        message = "Do you want to draw a new card ?"
    } else if(sum === 21){
        message = "You got a blackJack !"
        hasBlackjack = true
    } else {
        message = "You lost the game."
        isAlive = false
    }
    msgEl.textContent = message
}

function newCard(){
    if(sum > 21){

    } else {
        let newCard = getRandomCard()
        sum += newCard
        cards.push(newCard)
        sumEl.textContent = 'Sum: ' + sum
        renderGame()
    }
}
