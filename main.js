
    const InstructionButton = document.querySelector('.instructions-button');
    const Instructions = document.querySelector('.instructions');

    const handgrip1 = document.querySelector('.grip1');
    const handgrip2 = document.querySelector('.grip2');


    const userOption = document.querySelector('.useroptions');
    const userOptionrock = document.querySelector('.useroption1');
    const userOptionhand = document.querySelector('.useroption2');
    const userOptionscissor = document.querySelector('.useroption3');

    const pcOption = document.querySelector('.pcoptions');
    const pcdisable = document.querySelector('.disabled');
    const pcOptionrock = document.querySelector('.pcoption1');
    const pcOptionhand = document.querySelector('.pcoption2');
    const pcOptionscissor = document.querySelector('.pcoption3');


    const useraction = document.querySelector('.useractions');
    const userClickrock = document.querySelector('.useraction1');
    const userClickhand = document.querySelector('.useraction2');
    const userClickscissor = document.querySelector('.useraction3');

    const pcClickrock = document.querySelector('.pcaction1');
    const pcClickhand = document.querySelector('.pcaction2');
    const pcClickscissor = document.querySelector('.pcaction3');
    const choosebtn = document.querySelector(".choose");
    const message = document.querySelector(".message");
    const message1 = document.querySelector(".message1");



    const playGameBtn = document.querySelector(".playgame");

    const countdownScreen = document.getElementById("countdown-screen");
    const gameScreen = document.getElementById("game-screen");







    InstructionButton.addEventListener('click', function () {
      Instructions.style.display = 'block';
      setTimeout(function () {
        Instructions.style.display = 'none';
      }, 6000);
    });



    playGameBtn.style.pointerEvents = 'all';
    playGameBtn.addEventListener("click",display);


    function display() {
      InstructionButton.style.pointerEvents = "all"
      Instructions.style.display = 'none '
      pcOption.style.pointerEvents = 'none'
      userOption.style.pointerEvents = 'none'
      gameScreen.style.display = "block";
      countdownScreen.style.display = "none"
      choosebtn.style.display = 'block'
      message.innerHTML = ""
      Choose();
    };




    function Choose() {
      choosebtn.addEventListener('click', function (e) {
        userOption.style.pointerEvents = 'all'
        pcOption.style.display = '1';
        userOption.style.display = '1';
        pcOption.style.cursor = 'cursor';
        userOption.style.cursor = 'cursor';
        countdownScreen.style.display = "block";
        playGameBtn.style.display = 'none'
        startCountdown();
      })
    }




    function startCountdown() {
      let count = 3;
      countdownScreen.textContent = count;
      const intervalId = setInterval(() => {
        count--;
        countdownScreen.textContent = count;
        choosebtn.style.pointerEvents = 'none'
        if (count === 0) {
          clearInterval(intervalId);

          countdownScreen.style.display = "none";
          userOption.style.pointerEvents = 'none';
          pcOption.style.display = '0.5';
          userOption.style.display = '0.5';
          computerstop();
          choosebtn.style.pointerEvents = 'all';
        }
      }, 1000);
      message.style.display = 'block';
      cleanup();
    }




    function cleanup() {
      userClickrock.style.display = 'none';
      userClickhand.style.display = 'none';
      userClickscissor.style.display = 'none';
      handgrip1.style.display = 'block'
      pcClickrock.style.display = 'none';
      pcClickhand.style.display = 'none';
      pcClickscissor.style.display = 'none';
      handgrip2.style.display = 'block'
      message.textContent = ''

    }



    function computerstop() {
      if (userClickhand.style.display == 'none' && userClickrock.style.display == 'none' && userClickscissor.style.display == 'none') {
        message.textContent = 'Please select an option!';
        message.style.color = 'red';
        message.style.left = '38%'
        message.style.display = 'block';
        setTimeout(function () {
          message.style.display = 'none';
        }, 1000);
      } else {
        computerChoose();
      }
    }





    function computerChoose() {
      const options = ['rock', 'paper', 'scissor'];
      const randomIndex = Math.floor(Math.random() * options.length);
      const computerOption = options[randomIndex];

      if (computerOption === 'rock') {
        pcClickrock.style.display = 'block';
        pcClickhand.style.display = 'none';
        pcClickscissor.style.display = 'none';
        handgrip2.style.display = 'none';
      } else if (computerOption === 'paper') {
        pcClickrock.style.display = 'none';
        pcClickhand.style.display = 'block';
        pcClickscissor.style.display = 'none';
        handgrip2.style.display = 'none';
      } else if (computerOption === 'scissor') {
        pcClickrock.style.display = 'none';
        pcClickhand.style.display = 'none';
        pcClickscissor.style.display = 'block';
        handgrip2.style.display = 'none';
      }
      if (computerOption === 'rock') {
        pcClickrock.style.display = 'block';
        pcClickhand.style.display = 'none';
        pcClickscissor.style.display = 'none';
        handgrip2.style.display = 'none';

        if (userClickrock.style.display === 'block') {
          message.textContent = "It's a tie!";
          message.style.color = "#ffd23f"
          message.style.left = "45%"
        } else if (userClickhand.style.display === 'block') {
          message.textContent = "Paper covers rock! You win!";
          message.style.left = "34%";
          message.style.color = "green";

        } else if (userClickscissor.style.display === 'block') {
          message.textContent = "Rock crushes scissor! Computer wins!";
          message.style.color = "red";
          message.style.left = "32%";

        }
      } else if (computerOption === 'paper') {
        pcClickrock.style.display = 'none';
        pcClickhand.style.display = 'block';
        pcClickscissor.style.display = 'none';
        handgrip2.style.display = 'none';

        if (userClickrock.style.display === 'block') {
          message.textContent = "Paper covers rock! Computer wins!";
          message.style.color = "red";
          message.style.left = "32%";

        } else if (userClickhand.style.display === 'block') {
          message.textContent = "It's a tie!";
          message.style.color = "#ffd23f"
          message.style.left = "45%"
        } else if (userClickscissor.style.display === 'block') {
          message.textContent = "Scissor cuts paper! You win!";
          message.style.color = "green";
          message.style.left = "34%";

        }

      } else if (computerOption === 'scissor') {
        pcClickrock.style.display = 'none';
        pcClickhand.style.display = 'none';
        pcClickscissor.style.display = 'block';
        handgrip2.style.display = 'none';


        if (userClickrock.style.display === 'block') {
          message.textContent = "Rock crushes scissor! You win!";
          message.style.color = "green";
          message.style.left = "34%";

        } else if (userClickhand.style.display === 'block') {
          message.textContent = "Scissor cuts paper! Computer wins!";
          message.style.color = "red";
          message.style.left = "32%";

        } else if (userClickscissor.style.display === 'block') {
          message.textContent = "It's a tie!";
          message.style.color = "#ffd23f"
          message.style.left = "45%"
        }

      }

    }

    userOptionhand.addEventListener('click', function (e) {

      userClickrock.style.display = 'none';
      userClickhand.style.display = 'block';
      userClickscissor.style.display = 'none';
      handgrip1.style.display = 'none'
    })
    userOptionrock.addEventListener('click', function (e) {

      userClickrock.style.display = 'block';
      userClickhand.style.display = 'none';
      userClickscissor.style.display = 'none';
      handgrip1.style.display = 'none'
    })
    userOptionscissor.addEventListener('click', function (e) {

      userClickrock.style.display = 'none';
      userClickhand.style.display = 'none';
      userClickscissor.style.display = 'block';
      handgrip1.style.display = 'none'
    })
    pcOptionscissor.addEventListener('click', function (e) {
      pcClickrock.style.display = 'none';
      pcClickhand.style.display = 'block';
      pcClickscissor.style.display = 'none';
      handgrip2.style.display = 'none'
    })
    pcOptionrock.addEventListener('click', function (e) {
      pcClickrock.style.display = 'none';
      pcClickhand.style.display = 'block';
      pcClickscissor.style.display = 'none';
      handgrip2.style.display = 'none'
    })
    pcOptionhand.addEventListener('click', function (e) {
      pcClickrock.style.display = 'none';
      pcClickhand.style.display = 'block';
      pcClickscissor.style.display = 'none';
      handgrip2.style.display = 'none'
    })
