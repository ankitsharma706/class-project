document.addEventListener("DOMContentLoaded", () => {

    
    const holes = document.querySelectorAll(".hole");
    const scoreDisplay = document.getElementById("score");
    const timeDisplay = document.getElementById("time");
    const startBtn = document.getElementById("startBtn");
    const endBtn = document.getElementById("endBtn");

    
    let score = 0;
    let timeLeft = 30;
    let moleTimer = null;
    let gameTimer = null;
    let currentMole = null;
    let isGameRunning = false;

    function removeMole() {
        holes.forEach(hole => hole.classList.remove("mole"));
    }

    function randomMole() {
        if (!isGameRunning) return;

        removeMole();
        const randomIndex = Math.floor(Math.random() * holes.length);
        currentMole = holes[randomIndex];
        currentMole.classList.add("mole");
    }

    function startGame() {
        score = 0;
        timeLeft = 30;
        isGameRunning = true;

        scoreDisplay.innerHTML = score;
        timeDisplay.innerHTML = timeLeft;

        startBtn.disabled = true;
        endBtn.disabled = false;

        moleTimer = setInterval(randomMole, 800);

        gameTimer = setInterval(() => {
            timeLeft--;
            timeDisplay.innerHTML = timeLeft;

            if (timeLeft === 0) {
                endGame();
            }
        }, 1000);
    }

    function endGame() {
        isGameRunning = false;

        clearInterval(moleTimer);
        clearInterval(gameTimer);
        removeMole();

        startBtn.disabled = false;
        endBtn.disabled = true;

        alert("Game Over! Final Score: " + score);
    }

    holes.forEach(hole => {
        hole.addEventListener("click", () => {
            if (!isGameRunning) return;

            if (hole === currentMole) {
                score++;
                scoreDisplay.innerHTML = score;
                hole.classList.remove("mole");
            }
        });
    });

    startBtn.addEventListener("click", startGame);
    endBtn.addEventListener("click", endGame);

});
