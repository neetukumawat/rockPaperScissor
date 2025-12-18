function playGame(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let resultMessage = `You chose <strong>${playerChoice}</strong>. Computer chose <strong>${computerChoice}</strong>.<br>`;

    if (playerChoice === computerChoice) {
      resultMessage += "It's a <strong>tie</strong>!";
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'paper' && computerChoice === 'rock') ||
      (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
      resultMessage += "<strong>You win!</strong>";
    } else {
      resultMessage += "<strong>Computer wins!</strong>";
    }

    document.getElementById('result').innerHTML = resultMessage;
  }