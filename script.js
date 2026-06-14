var turn = "x";
var gameOver = false;

var body = document.querySelector("body");
var heading = document.querySelector(".heading");
var restart = document.querySelector(".restart");
var itemArray = document.getElementsByClassName("grid-item");

function checkWinner(player) {
    const conditions = [
        [itemArray[0], itemArray[1], itemArray[2]].every(cell => cell.dataset.value === player),
        [itemArray[3], itemArray[4], itemArray[5]].every(cell => cell.dataset.value === player),
        [itemArray[6], itemArray[7], itemArray[8]].every(cell => cell.dataset.value === player),

        [itemArray[0], itemArray[3], itemArray[6]].every(cell => cell.dataset.value === player),
        [itemArray[1], itemArray[4], itemArray[7]].every(cell => cell.dataset.value === player),
        [itemArray[2], itemArray[5], itemArray[8]].every(cell => cell.dataset.value === player),

        [itemArray[0], itemArray[4], itemArray[8]].every(cell => cell.dataset.value === player),
        [itemArray[2], itemArray[4], itemArray[6]].every(cell => cell.dataset.value === player)
    ];

    return conditions.some(condition => condition);
}

function checkDraw() {
    let result = true;
    for (let item of itemArray) {
        if (!(item.dataset.value === "x" || item.dataset.value === "o")) {
            result = false;
            break;
        }
    }

    return result;
}

restart.addEventListener("click", function(event) {
    location.reload();
});

for (const item of itemArray) {
    item.addEventListener("click", function () {

        if (item.dataset.value) {
            return;
        }

        if (gameOver) {
            return;
        }

        if (turn === "x") {
            item.innerHTML = "<img src='./icons/x.png'>";
            item.dataset.value = "x";

            if (checkWinner("x")) {
                heading.innerHTML = "X wins!";
                gameOver = true;
                setTimeout(() => {
                    alert("X Wins!");
                }, 0);
                return;
            }

            if (checkDraw()) {
                heading.innerHTML = "Draw!";
                gameOver = true;
                body.classList.add("draw");
                setTimeout(() => {
                    alert("Draw!");
                }, 0);
                return;
            }

            turn = "o";
            heading.innerHTML = "O to play";

            body.classList.remove("x-turn");
            body.classList.add("o-turn");
        } else {
            item.innerHTML = "<img src='./icons/o.png'>";
            item.dataset.value = "o";

            if (checkWinner("o")) {
                heading.innerHTML = "O wins!";
                gameOver = true;
                setTimeout(() => {
                    alert("O Wins!");
                }, 0);
                return;
            }

            if (checkDraw()) {
                heading.innerHTML = "Draw!";
                gameOver = true;
                body.classList.add("draw");
                setTimeout(() => {
                    alert("Draw!");
                }, 0);
                return;
            }

            turn = "x";
            heading.innerHTML = "X to play";

            body.classList.remove("o-turn");
            body.classList.add("x-turn");
        }
    });
}