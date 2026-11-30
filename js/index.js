const startScreen = document.querySelector(".start-screen");
const gameScreen = document.querySelector(".game-screen");
const endScreen = document.querySelector(".end-screen");
const startButton = document.querySelector(".start-btn");

const howtoplayScreen = document.querySelector(".howtoplay-screen");
const howtoplayButton = document.querySelector(".howtoplay-btn");
const gameContainer = document.querySelector(".game-container");

const yesButton = document.querySelector(".yes-btn");
const backButton = document.querySelector(".back-btn");

const startMusicBtn = document.querySelector("#start-music-btn");
const gameMusicBtn = document.querySelector("#game-music-btn");
const startMusic = document.querySelector("#start-music");
const gameMusic = document.querySelector("#game-music");

let isStartMusicPlaying = false;

startMusicBtn.addEventListener("click", () => {
  if (isStartMusicPlaying === false) {
    startMusic.play();
    isStartMusicPlaying = true;
    startMusicBtn.textContent = "🔊";
  } else {
    startMusic.pause();
    isStartMusicPlaying = false;
    startMusicBtn.textContent = "🔇";
  }
});

let isGameMusicPlaying = false;

gameMusicBtn.addEventListener("click", () => {
  if (isGameMusicPlaying === false) {
    gameMusic.play();
    isGameMusicPlaying = true;
    gameMusicBtn.textContent = "🔊";
  } else {
    gameMusic.pause();
    isGameMusicPlaying = false;
    gameMusicBtn.textContent = "🔇";
  }
});

startButton.addEventListener("click", () => {
  startScreen.style.display = "none";
  gameScreen.style.display = "flex";
  gameContainer.style.display = "flex";
});

howtoplayButton.addEventListener("click", () => {
  startScreen.style.display = "none";
  howtoplayScreen.style.display = "flex";
  gameContainer.style.display = "flex";
});

backButton.addEventListener("click", () => {
  howtoplayScreen.style.display = "none";
  gameContainer.style.display = "none";
  startScreen.style.display = "flex";
});

let game;

window.addEventListener("load", () => {
  yesButton.addEventListener("click", () => {
    if (game && game.player) {
      game.player.element.remove();
    }
    gameMusic.play();
    isGameMusicPlaying = true;
    gameMusicBtn.textContent = "🔊";

    game = new Game();
    game.startGame();
  });
});

window.addEventListener("load", () => {
  startButton.addEventListener("click", () => {
    startMusic.pause();
    isStartMusicPlaying = false;
    startMusicBtn.textContent = "🔇";

    gameMusic.play();
    isGameMusicPlaying = true;
    gameMusicBtn.textContent = "🔊";

    game = new Game();
    game.startGame();
  });

  document.addEventListener("keydown", (e) => {
    if (game !== undefined) {
      if (e.key === " ") {
        if (game.player.isJumping === false) {
          game.player.jump();
        }
      }
      if (e.key === "ArrowLeft") {
        game.player.moveLeft();
      }
      if (e.key === "ArrowRight") {
        game.player.moveRight();
      }
    }
  });
});
