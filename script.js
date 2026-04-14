let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice"); // access images
const msg = document.querySelector("#msg"); // access message

const user = document.querySelector("#user-score"); // access user score
const comp = document.querySelector("#comp-score"); // access comp score

const restart = document.querySelector(".restart"); // rest property

// computers guess
const computerGuess = () => {
  let options = ["snake", "water", "gun"];
  let randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

// draw logic
const draw = () => {
  msg.innerText = "It's a draw! Try again...";
  msg.style.backgroundColor = "blue";
};

// results
const result = (userWin, userGuess, compGuess) => {
  if (userWin) {
    userScore++;
    user.innerText = userScore;
    msg.innerText = `You win! ${userGuess} beats ${compGuess}`;
    msg.style.backgroundColor = "green";
  } else {
    computerScore++;
    comp.innerText = computerScore;
    msg.innerText = `Computer wins! ${compGuess} beats ${userGuess}`;
    msg.style.backgroundColor = "red";
  }
};

// play the game
const playGame = (UserChoice) => {
  compChoice = computerGuess();
  if (UserChoice === compChoice) {
    draw();
  } else {
    let userWin = true;
    if (UserChoice === "snake") {
      userWin = compChoice === "water" ? true : false;
    } else if (UserChoice === "water") {
      userWin = compChoice === "gun" ? true : false;
    } else {
      userWin = compChoice === "snake" ? false : true;
    }
    result(userWin, UserChoice, compChoice);
  }
};

// Restart Logic

restart.addEventListener("click", () => {
  user.innerText = 0;
  comp.innerText = 0;
});

// users guess
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const uChoice = choice.getAttribute("id");
    playGame(uChoice);
  });
});
