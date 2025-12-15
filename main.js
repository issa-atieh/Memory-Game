// Start Game

let btnStartGame = document.querySelector(".splash > input");
let spanName = document.querySelector(".name span");

btnStartGame.onclick = function () {
  let yourName = prompt("What is you name: ");

  if (yourName == null || yourName == "") spanName.innerHTML = "Unknown";
  else spanName.innerHTML = yourName;

  btnStartGame.parentElement.remove();

  blocks.forEach((block, index) => {
    block.style.order = orderRange[index];

    block.classList.add("is-flipped");
    setTimeout(() => {
      block.classList.remove("is-flipped");
    }, duration);
  });
};

// variables
let duration = 1000;

let blocksContainer = document.querySelector(".memory-game-block");

let blocks = Array.from(blocksContainer.children);

let orderRange = [...Array(blocks.length).keys()];

shiffle(orderRange);

blocks.forEach((block, index) => {
  block.style.order = orderRange[index];

  block.addEventListener("click", function () {
    flipBlock(block);
  });
});

function flipBlock(selectedBlock) {
  selectedBlock.classList.add("is-flipped");

  let allSelectedBlocks = blocks.filter((flippedBlock) =>
    flippedBlock.classList.contains("is-flipped")
  );

  if (allSelectedBlocks.length === 2) {
    console.log("2 card are flipped");

    // function to stop clicking the cards
    stopClicking();
    // check match the cards
    checkMatchedBlock(allSelectedBlocks[0], allSelectedBlocks[1]);
  }
}

function stopClicking() {
  blocksContainer.classList.add("stop-clicking");

  setTimeout(() => {
    blocksContainer.classList.remove("stop-clicking");
  }, duration);
}

function checkMatchedBlock(firstBlock, secondBlock) {
  let triesElement = document.querySelector(".tries span");
  if (firstBlock.dataset.technology === secondBlock.dataset.technology) {
    firstBlock.classList.remove("is-flipped");
    secondBlock.classList.remove("is-flipped");

    firstBlock.classList.add("has-match");
    secondBlock.classList.add("has-match");
  } else {
    triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;

    setTimeout(() => {
      firstBlock.classList.remove("is-flipped");
      secondBlock.classList.remove("is-flipped");
    }, duration);
  }
}

function shiffle(array) {
  let current = array.length,
    temp,
    random;

  while (current > 0) {
    random = Math.floor(Math.random() * current);
    current--;
    temp = array[current];
    array[current] = array[random];
    array[random] = temp;
  }

  return array;
}
