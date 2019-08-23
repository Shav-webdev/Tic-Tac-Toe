let firstName;
let secondName;
let beginButton = document.getElementById("begin-game");
let tryAgainButton = document.getElementById("try-again");
    tryAgainButton.addEventListener("click", unmarkSquare);

let count = 0;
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

let arr = document.getElementsByClassName('square');

function unmarkSquare(){
    count = 0;
    for (let i = 0; i < arr.length; i++) {
            arr[i].innerText = "";
            arr[i].classList.remove("win");
    }
    return addMarks();
}

function getPlayersName() {
    firstName = prompt("Enter player-1 name", "Player-1");
    secondName = prompt("Enter player-2 name", "Player-1");
    let arr1 = document.getElementsByClassName('player');
    arr1[0].innerText = "Player 1:" + firstName;
    arr1[1].innerText = "Player 2:" + secondName;
    addMarks();
}

beginButton.addEventListener("click", getPlayersName);

function addMarks() {
    for (let i = 0; i < arr.length; i++) {
        arr[i].addEventListener('click', markSquare);
    }
}

function markSquare() {
    if(count % 2 === 0){
        if(this.innerText === ""){
            this.innerText = 'X';
            count++;
        }
    }else{
        if(this.innerText === ""){
            this.innerText = 'O';
            count++;
        }
    }
    findSuccess();
}

function findSuccess() {
    if(count === 9){
       alert(`No one win, try again`);
    }
    for (let i = 0; i < successArr.length; i++) {
        if (arr[successArr[i][0]].innerText === "X" && arr[successArr[i][1]].innerText === "X" && arr[successArr[i][2]].innerText === "X")  {
            arr[successArr[i][0]].classList.add("win");
            arr[successArr[i][1]].classList.add("win");
            arr[successArr[i][2]].classList.add("win");
            stopToClick();
            alert(`Win player ${firstName }`)
        }else if (arr[successArr[i][0]].innerText === "O" && arr[successArr[i][1]].innerText === "O" && arr[successArr[i][2]].innerText === "O")  {
            arr[successArr[i][0]].classList.add("win");
            arr[successArr[i][1]].classList.add("win");
            arr[successArr[i][2]].classList.add("win");
            stopToClick();
            alert(`Win player ${secondName }`)
        }
    }
}

function stopToClick(){
    for (let i = 0; i <arr.length ; i++) {
        arr[i].removeEventListener("click", markSquare);
    }
}