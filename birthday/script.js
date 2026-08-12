function go(page) {
    window.location.href = page;
}


/* =================================
   PASSWORD PAGE
================================= */

function checkPassword() {

    const input =
        document.getElementById("password");

    const error =
        document.getElementById("error");

    if (!input || !error) return;

    const password =
        input.value.trim().toLowerCase();

    if (password === "amymoe") {

        window.location.href =
            "birthday.html";

    } else {

        error.textContent =
            "Hmm... try again, bestie 💗";

        input.value = "";

        input.focus();
    }
}


/* =================================
   QUIZ
================================= */

const quizQuestions = [

    {
        question:
            "What is a cute night-sky favorite?",

        options: [
            ["☀️ Sun", "sun"],
            ["🌙 Moon", "moon"],
            ["☁️ Cloud", "cloud"]
        ],

        answer: "moon"
    },

    {
        question:
            "Which color feels extra soft?",

        options: [
            ["💗 Pink", "pink"],
            ["🖤 Black", "black"],
            ["🩶 Gray", "gray"]
        ],

        answer: "pink"
    },

    {
        question:
            "What comes after the quiz?",

        options: [
            ["🎂 Cake", "cake"],
            ["📚 Homework", "homework"],
            ["⏰ Alarm", "alarm"]
        ],

        answer: "cake"
    }

];

let quizIndex = 0;

let quizScore = 0;


function chooseQuiz(answer) {

    if (answer === quizQuestions[quizIndex].answer) {

        quizScore++;

    }

    quizIndex++;

    updateQuiz();

}


function updateQuiz() {

    const question =
        document.getElementById("question");

    const quizBox =
        document.getElementById("quizBox");

    const result =
        document.getElementById("result");

    const progress =
        document.querySelector(".progress i");

    if (!question || !quizBox) return;


    /* Quiz finished */

    if (quizIndex >= quizQuestions.length) {

        question.textContent =
            "Quiz Complete! 🎉";

        quizBox.innerHTML = "";

        result.textContent =
            `You got ${quizScore}/${quizQuestions.length}! 💗`;

        if (progress) {

            progress.style.width = "100%";

        }

        setTimeout(() => {

            window.location.href =
                "cake.html";

        }, 1500);

        return;
    }


    /* Next question */

    const current =
        quizQuestions[quizIndex];

    question.textContent =
        current.question;


    quizBox.innerHTML = "";


    current.options.forEach(
        ([text, value]) => {

            const button =
                document.createElement("button");

            button.className =
                "quiz-option";

            button.textContent =
                text;

            button.onclick =
                () => chooseQuiz(value);

            quizBox.appendChild(button);

        }
    );


    if (progress) {

        const percent =
            ((quizIndex + 1) /
                quizQuestions.length) * 100;

        progress.style.width =
            percent + "%";
    }

}


/* =================================
   CAKE / CANDLE
================================= */

function blowCandle() {

    const candle =
        document.getElementById("candle");

    const message =
        document.getElementById("wishMsg");

    const button =
        document.getElementById("blowBtn");


    if (!candle) return;


    /* Already blown */

    if (candle.classList.contains("off")) {

        return;
    }


    /* Turn candle off */

    candle.classList.add("off");


    message.textContent =
        "Yayyy! The candle is out! ✨ " +
        "Make your wish and keep it close. 💗";


    button.textContent =
        "Continue to My Wish 💌";


    button.onclick = function () {

        window.location.href =
            "wish.html";

    };

}


/* =================================
   MEMORY / BRAIN GAME
================================= */


/*
   The sequence Amy Moe
   needs to remember.
*/

const gameSequence = [
    1,
    3,
    6,
    2,
    5,
];


let gameStep = 0;

let gameLocked = true;


function startBrainGame() {

    gameStep = 0;

    gameLocked = true;


    const message =
        document.getElementById("gameMsg");


    if (message) {

        message.textContent =
            "Watch carefully... 👀✨";

    }


    showSequence();

}


function showSequence() {

    const tiles =
        document.querySelectorAll(".tile");


    if (!tiles.length) return;


    /* Remove old active states */

    tiles.forEach(tile => {

        tile.classList.remove(
            "active"
        );

    });


    gameSequence.forEach(
        (number, index) => {

            setTimeout(() => {

                const tile =
                    tiles[number - 1];

                if (tile) {

                    tile.classList.add(
                        "active"
                    );

                }

            }, index * 600);


            setTimeout(() => {

                const tile =
                    tiles[number - 1];

                if (tile) {

                    tile.classList.remove(
                        "active"
                    );

                }

            }, index * 600 + 350);

        }
    );


    /* Allow player to click */

    setTimeout(() => {

        gameLocked = false;

        const message =
            document.getElementById(
                "gameMsg"
            );

        if (message) {

            message.textContent =
                "Now repeat the sequence! 🧠💗";

        }

    }, gameSequence.length * 600 + 200);

}


function pressTile(number) {

    if (gameLocked) return;


    const message =
        document.getElementById(
            "gameMsg"
        );


    /* Wrong answer */

    if (
        number !==
        gameSequence[gameStep]
    ) {

        gameLocked = true;

        gameStep = 0;


        if (message) {

            message.textContent =
                "Oops! Almost! 😭 " +
                "Try again! 💗";

        }


        setTimeout(() => {

            startBrainGame();

        }, 1000);


        return;
    }


    /* Correct answer */

    gameStep++;


    /* Player won */

    if (
        gameStep ===
        gameSequence.length
    ) {

        gameLocked = true;


        if (message) {

            message.textContent =
                "You Won!! 🎉💖 " +
                "Unlocking your final letter...";
        }


        setTimeout(() => {

            window.location.href =
                "final.html";

        }, 1500);

    }

}