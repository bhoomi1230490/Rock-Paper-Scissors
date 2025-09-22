let userScore = 0;
let compScore = 0 ; 

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-board");
const compScorePara = document.querySelector("#comp-board");

const genCompChoice = () => 
    {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
    // rock, paper, scissor
}

const drawGame = () =>
    {
    msg.innerText = "Game was Draw, Play Again !! ";
    msg.style.backgroundColor = "#081b31";
};

const ShowWinner = (userWin, userChoice, compChoice) =>
{
    if(userWin)
    {
        userScore ++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else 
    {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText =  `You Lost! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => 
    {
    // to generate computer choice :-
    const compChoice = genCompChoice();

    if(userChoice == compChoice)
        {
        drawGame();
    }
    else
        {
        let userWin = true;
        if(userChoice === "rock")
        {
            // compChoice -> scissor, paper
            userWin = compChoice === 'paper' ? false : true;
        }
        else if (userChoice === "paper")
        {
            // compChoice -> scissor, rock
            userWin = compChoice === "scissor" ? false : true ;
        }
        else
        {
            // compChoice -> rock, paper
            userWin = compChoice === "rock" ? false : true ;
        }
        ShowWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => 
    {
    choice.addEventListener("click", () => 
        {
        const userChoice= choice.getAttribute("id");
        playGame(userChoice);
    });
});

