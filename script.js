let firstName;
let secondName;
let firstPlayerName;
let secondPlayerName;
let beginTwoPlayersButton = document.getElementById("two-players");
let beginGame = document.getElementById("begin-game");
let vsComputer = document.getElementById("vs-comp");
let tryAgainButton = document.getElementById("try-again");
    tryAgainButton.addEventListener("click", unmarkSquare);
let finishGame = false;
let getCharacter = document.querySelectorAll('input[type=radio]');
let firstPlayer = null;
let secondPlayer = null;
let count = 0;
let arr = document.getElementsByClassName('square');
let successArr = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];
vsComputer.addEventListener("click", startGame);

function startGame(){
    beginGame.disabled = true;
    getCharacter[0].addEventListener("change", chooseCharacter);
    getCharacter[1].addEventListener("change", chooseCharacter);
}

function chooseCharacter() {
    if (getCharacter[0].checked === true){
        beginGame.disabled = false;
        firstPlayer = "O";
        secondPlayer = "X";
    } else if (getCharacter[1].checked === true){
        beginGame.disabled = false;
        firstPlayer = "X";
        secondPlayer = "O";
    } else {
        beginGame.disabled = true;
    }
}

function unmarkSquare(){
    finishGame = false;
    vsComputer.disabled = false;
    beginTwoPlayersButton.disabled = false;
    count = 0;
    firstPlayer = null;
    secondPlayer = null;
    getCharacter[0].checked = false;
    getCharacter[1].checked = false;
    for (let i = 0; i < arr.length; i++) {
        arr[i].innerText = "";
        arr[i].classList.remove("win");
        arr[i].removeEventListener("click", markSquare);
        arr[i].removeEventListener("click", playerVsComputerClick);
    }
    let arr1 = document.getElementsByClassName('player');
    arr1[0].innerText = "";
    arr1[1].innerText = "";
}

function getPlayersName() {
    firstPlayer = "X";
    secondPlayer = "O";
    beginTwoPlayersButton.disabled = true;
    vsComputer.disabled = true;
    firstName = prompt("Enter player-1 name", "Player-1");
    secondName = prompt("Enter player-2 name", "Player-2");
    firstPlayerName = firstName;
    secondPlayerName = secondName;
    let arr1 = document.getElementsByClassName('player');
    arr1[0].innerText = "Player 1: " + firstName;
    arr1[1].innerText = "Player 2: " + secondName;
    addMarks();
}

beginTwoPlayersButton.addEventListener("click", getPlayersName);

function addMarks() {
    for (let i = 0; i < arr.length; i++) {
        arr[i].addEventListener('click', markSquare);
    }
}

function markSquare() {
    if (count % 2 === 0) {
        if (this.innerText === "") {
            this.innerText = firstPlayer;
            count++;
        }
    } else {
        if (this.innerText === "") {
            this.innerText = secondPlayer;
            count++;
        }
    }
    findSuccess();
}

function findSuccess() {
    for (let i = 0; i < successArr.length; i++) {
        if (arr[successArr[i][0]].innerText === firstPlayer &&
            arr[successArr[i][1]].innerText === firstPlayer &&
            arr[successArr[i][2]].innerText === firstPlayer) {
            arr[successArr[i][0]].classList.add("win");
            arr[successArr[i][1]].classList.add("win");
            arr[successArr[i][2]].classList.add("win");
            stopToClick();
            finishGame = true;
            alert(`${firstPlayerName} wins!`);
            return;
        } else if (arr[successArr[i][0]].innerText === secondPlayer &&
                   arr[successArr[i][1]].innerText === secondPlayer &&
                   arr[successArr[i][2]].innerText === secondPlayer) {
            arr[successArr[i][0]].classList.add("win");
            arr[successArr[i][1]].classList.add("win");
            arr[successArr[i][2]].classList.add("win");
            stopToClick();
            finishGame = true;
            alert(`${secondPlayerName} wins!`);
            return;
        }
    }
    if (count === 9 && finishGame === false) {
        alert("It's a draw! Try again.");
    }
}

function stopToClick(){
    for (let i = 0; i < arr.length; i++) {
        arr[i].removeEventListener("click", markSquare);
        arr[i].removeEventListener("click", playerVsComputerClick);
    }
}

beginGame.addEventListener("click", getPlayerName);

function getPlayerName() {
    vsComputer.disabled = true;
    beginTwoPlayersButton.disabled = true;
    firstName = prompt("Enter player name", "Player");
    secondName = "Computer";
    firstPlayerName = "Computer";
    secondPlayerName = firstName;
    let arr1 = document.getElementsByClassName('player');
    arr1[0].innerText = "Player 1: " + secondName;
    arr1[1].innerText = "Player 2: " + firstName;
    for (let i = 0; i < arr.length; i++) {
        arr[i].addEventListener('click', playerVsComputerClick);
    }
    addComputerMarks();
}

function playerVsComputerClick() {
    if (finishGame === false && this.innerText === "") {
        this.innerText = secondPlayer;
        ++count;
        findSuccess();
        addComputerMarks();
    }
}

function addComputerMarks() {
    if (finishGame === false) {
        let rand = Math.floor(Math.random() * 9);
        if (arr[rand].innerText === "") {
            arr[rand].innerText = firstPlayer;
            ++count;
            findSuccess();
        } else {
            addComputerMarks();
        }
    }
}