let score = JSON.parse(localStorage.getItem('score')) || {
    wins : 0,
    losses : 0,
    ties : 0
};
/*
if (score === null) {
score = {
    wins : 0,
    losses : 0,
    ties : 0
};
}
*/

//************  FUNCTIONS BLOCK  ****************       
let isAutoPlaying = false;
let intervalId;

    document.querySelector('.js-auto-play-button').addEventListener('click', () => {
        autoPlay();
    });
    document.body.addEventListener('keydown' , (event) =>{
        if(event.key === 'a'){
            autoPlay();
        }
    });
function autoPlay(){

    if(!isAutoPlaying){
        intervalId = setInterval(function(){
            const playerMove = pickComputerMove();
            playGame(playerMove);
        },1000);
        isAutoPlaying = true;

        document.querySelector('.js-auto-play-button').innerHTML = 'Stop Playing';
    }else{
        clearInterval(intervalId);
        isAutoPlaying = false;
        document.querySelector('.js-auto-play-button').innerHTML = 'Auto Play';
    }
    
}

    document.querySelector('.js-rock-button').addEventListener('click', () => {
        playGame('Rock');
    });

    document.querySelector('.js-paper-button').addEventListener('click', () => {
        playGame('Paper');
    });

    document.querySelector('.js-scissor-button').addEventListener('click', () => {
        playGame('Scissors');
    });

    document.body.addEventListener('keydown' , (event) =>{
        if( event.key === 'r'){
            playGame('Rock'); 
        }else if( event.key === 'p') {
            playGame('paper');
        }else if( event.key === 's') {
            playGame('Scissors');
        }else if(event.key === 'Backspace'){
            showResetConfirmation();
        }
    });


function playGame(playerMove){

    const computerMove = pickComputerMove();

    let result = ' ';

    if(playerMove === 'Scissors'){
    
        if(computerMove === 'Rock'){

                result = 'You Lose.';
        }else if(computerMove === 'Paper'){


                result = 'You Win.';
        }else if(computerMove === 'Scissors'){
                
                result = 'Tie.';
        }

    }else if(playerMove === 'Paper'){
    
        if(computerMove === 'Rock'){

                result = 'You Win.';
        }else if(computerMove === 'Paper'){


                result = 'Tie.';
        }else if(computerMove === 'Scissors'){
                
                result = 'You Lose.';
        }

    }else if(playerMove === 'Rock'){
        
        if(computerMove === 'Rock'){

                result = 'Tie.';
        }else if(computerMove === 'Paper'){


                result = 'You Win.';
        }else if(computerMove === 'Scissors'){
                
                result = 'You Lose.';
        }
    } 

    if( result === 'You Win.'){
        score.wins += 1;
    }else if( result === 'You Lose.') {
        score.losses ++;
    }else if( result === 'Tie.'){
        score.ties ++;
    }

    localStorage.setItem('score' , JSON.stringify(score));


    document.querySelector('.js-result').innerHTML = `${result}`;

    document.querySelector('.js-moves').innerHTML = ` You
    <img src="images/${playerMove}-emoji.png" class="img-icon">
    <img src="images/${computerMove}-emoji.png" class="img-icon">
    Computer`;

    updateScoreElement();

}

    document.querySelector('.js-reset-score-button').addEventListener('click', () => {
        showResetConfirmation();
    });


function showResetConfirmation(){
    document.querySelector('.js-reset-confirmation').innerHTML =`
        Are you sure to reset the score?
        <button class="js-reset-confirmation-yes yes-button">
            Yes
        </button>

        <button class="js-reset-confirmation-no no-button">
        No
        </button>
    `;
    document.querySelector('.js-reset-confirmation-yes').addEventListener('click' ,() =>{
        score.wins = 0 ;
        score.losses = 0;
        score.ties = 0;
        updateScoreElement();
        hideResetConfirmation();
    });
    document.querySelector('.js-reset-confirmation-no').addEventListener('click', () =>{
        hideResetConfirmation();
    });
}

function hideResetConfirmation() {
    document.querySelector('.js-reset-confirmation')
      .innerHTML = '';
}

function updateScoreElement() {
    document.querySelector('.js-score').innerHTML = `Wins: ${score.wins} Losses: ${score.losses} Ties: ${score.ties}`;
}

function pickComputerMove(){

    const randomNumber = Math.random();

    let computerMove = ' ';

    if( randomNumber >= 0 && randomNumber < 1/3){

        computerMove = 'Rock';

    }else if( randomNumber >= 1/3 && randomNumber <2/3){

        computerMove = 'Paper';

    }else if( randomNumber >= 2/3 && randomNumber <1){

        computerMove = 'Scissors';
    }

    console.log(computerMove);
    return computerMove;

}
