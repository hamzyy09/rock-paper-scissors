arr = ["paper", "rock", "scissors"];
let computerScore = 0;
let playerScore = 0;

function computerChoice() {
  randomNumber = Math.random() * 3;
  newNumber = Math.floor(randomNumber);

  choice = arr[newNumber];
  return choice;
}
function humanChoice() {
  input = prompt("Choice any one: rock , scissors , paper ");
  return input;
}
function getWinner(player , computer){
    if (player === computer){
            console.log("Its draw");
    }else if(
        (player === 'rock') && (computer==="paper") || (player === 'scissors') && (computer==="paper") || (player === 'paper') && (computer==="rock")
    ){
        console.log("You win");
        return 'player';
    }else{
        console.log("Computer wins!");
        return 'computer';
        return 'computer';
    }
}

function playGame(){
    let attempt = 1;
    while (attempt<=5){
        console.log(`--attempt ${attempt}--`)
        
        const player = humanChoice();
        const computer = computerChoice();

        console.log(`You choose: ${player} `);
        console.log(`Computer choose: ${computer} `);
        const winner = getWinner(player, computer);
        
        if (winner === "player"){
            playerScore++;
        }else if (winner === "computer"){
            computerScore++ ;
        }
        console.log(`Score--> Player: ${playerScore} | Computer: ${computerScore}`);
        attempt++;
        }
}
playGame();

