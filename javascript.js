
// CALCULATE a random number and return it as a string with the computer choice between rock, paper, and scissors


function getComputerChoice () {
    // COMPUTE a random number  
    let randomNumber = Math.random();
    // IF random number is less than 1/3 or 33%, return Rock
    // ELSEIF random number is more than or equal to 2/3 or 66%, return Scissors
    // ELSE return Paper
    if (randomNumber < 1/3) {
        return 'rock'
    } else if (randomNumber >= 2/3) {
        return 'scissors'
    } else {
        return 'paper'
    }
}

// GET player choice by returning the value input by the player in a prompt
function getHumanChoice () {
    return prompt('Rock, Paper, Scissors!!!!: ')
}

function playGame () {
    // INIT the scores for the player and the computer, and number of rounds
    let humanScore = 0;
    let computerScore = 0;
    let rounds = 0;

    function playRound () {
        // CALL humanSelection to get player's input on each round
        let humanSelection = getHumanChoice().toLowerCase();
        // CALL computerSelection to get the computer's play each round 
        let computerSelection = getComputerChoice();
        switch (humanSelection) {
            // CASE human plays rock
            case 'rock':
                // CASE computer plays rock vs rock
                switch (computerSelection) {
                    case 'rock':
                        console.log('It\'s a TIE!!!!!');
                        break;
                        // CASE computer plays paper vs rock
                    case 'paper':
                        console.log('You LOSE. Paper beats Rock!');
                        computerScore++;
                        rounds++;
                        break;
                        // CASE computer plays scissors vs rock
                    default:
                        console.log('You WIN. Rock beats Scissors!');
                        humanScore++;
                        rounds++;
                }
                break;
            // CASE human plays paper
            case 'paper':
                switch (computerSelection) {
                    // CASE computer plays rock vs paper
                    case 'rock':
                        console.log('You WIN. Paper beats Rock!');
                        humanScore++;
                        rounds++;
                        break;
                        // CASE computer plays paper vs paper
                    case 'paper':
                        console.log('It\'s a TIE!!!!!');
                        break;
                        // CASE computer plays paper vs scissors 
                    default:
                        console.log('You LOSE. Scissors beats Paper!');
                        computerScore++;
                        rounds++;
                }
                break;
            // CASE human plays scissors
            case 'scissors':
                switch (computerSelection) {
                    // CASE computer plays rock vs scissors
                    case 'rock':
                        console.log('You LOSE. Rock beats Scissors!');
                        computerScore++;
                        rounds++;
                        break;
                        // CASE computer plays paper vs scissors
                    case 'paper':
                        console.log('You WIN. Scissors beats Paper!');
                        humanScore++;
                        rounds++;
                        break;
                        // CASE computer plays scissors vs scissors
                    default:
                        console.log('It\'s a TIE!!!!!');   
                }
        }
    }
    // CALL playRound until the number of rounds is 5. The game will keep running until there's been 
    // 5 rounds with a winner/loser, or non-tied rounds
    do {
        playRound();
    } while (rounds < 5);
    // IF human wins, show this message
    if (humanScore > computerScore) {
        console.log('You WIN. CONGRATULATIONS!');
    } else {
        // ELSE (the game as designed only has a winner and a loser, there's no tied games)
        console.log('You LOSE. Better luck next time!');
    }
    // SHOW the total scores
    console.log(`Your Score: ${humanScore}. Computer Score: ${computerScore}`);
}

playGame();

