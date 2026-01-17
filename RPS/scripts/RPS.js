 let score = JSON.parse(localStorage.getItem('score'))
            || {
            wins: 0,
            losses:  0,
            ties : 0
        };

        updateScoreElement();

        let isAutoPlaying = false;
        let intervalid;
        

        function autoPlay(){
            if(!isAutoPlaying){
                intervalid = setInterval(()=>{
                    let playerMove = pickComputerMove();
                    playGame(playerMove);
                },1000);
                isAutoPlaying= true;
            }
            else{
                clearInterval(intervalid);
                isAutoPlaying=false;
            }
        }

        document.querySelector('.js-rock-button')
        .addEventListener('click', ()=>{
            playGame('rock');
        });

        document.querySelector('.js-paper-button')
        .addEventListener('click', ()=>{
            playGame('paper');
        });

        document.querySelector('.js-scissor-button')
        .addEventListener('click', ()=>{
            playGame('scissor');
        });

        document.body.addEventListener('keydown', (event)=>{
            if(event.key === 'r'){
                playGame('rock');
            }
            else if(event.key === 'p'){
                playGame('paper');
            }
            else if(event.key === 's'){
                playGame('scissor');
            }
        })

        function playGame(playerMove){
            const computerMove = pickComputerMove();
            let result = '';
            if (playerMove === 'scissor'){
                if(computerMove === 'rock'){
                    result = 'You lose';
                }
                else if(computerMove === 'paper'){
                    result = 'You Win';
                }
                else if(computerMove === 'scissor'){
                    result = 'Tie';
                }
            }

            else if(playerMove === 'paper'){
                if(computerMove === 'rock'){
                    result = 'You Win';
                }
                else if(computerMove === 'paper'){
                    result = 'Tie';
                }
                else if(computerMove === 'scissor'){
                    result = 'You lose';
                }
            }

            else if (playerMove === 'rock'){
                if(computerMove === 'rock'){
                    result = 'Tie';
                }
                else if(computerMove === 'paper'){
                    result = 'You lose';
                }
                else if(computerMove === 'scissor'){
                    result = 'You Win';
                }
            }
            // update score 

            if(result === 'Tie'){
                score.ties +=1;
            }
            else if(result === 'You lose'){
                score.losses +=1;
            }
            else if(result === 'You Win'){
                score.wins += 1;
            }

            //Local storage
            localStorage.setItem('score', JSON.stringify(score));

            updateScoreElement();

            document.querySelector('.js-result').innerHTML = `${result}`;
            document.querySelector('.js-moves').innerHTML = `you 
            <img src="images/${playerMove}-emoji.png"
            class= "move-icon">
            <img src = "images/${computerMove}-emoji.png"
            class= "move-icon">
            computer`;
        }

        function updateScoreElement(){
        document.querySelector('.js-score').innerHTML = `win:
            ${score.wins}, losses: ${score.losses}, tie: ${score.ties}`;
        }

        function pickComputerMove(){
            let computerMove = '';
            const randomNumber = Math.random();
            if (randomNumber >=0 && randomNumber < 1/3){
                computerMove = 'rock';
            }
            else if (randomNumber >=1/3 && randomNumber < 2/3){
                computerMove = 'paper';
            }
            else if(randomNumber >= 2/3 && randomNumber <=1){
                computerMove = 'scissor'
            }
            return computerMove;
        }

     