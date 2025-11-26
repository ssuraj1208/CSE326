let btns=document.querySelectorAll(".btn");
let resetbtn=document.querySelector(".reset-btn");
let playerO=true;

const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

btns.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText !== "") return; // Prevent overwriting

    if (playerO) {
      box.innerText = "O";
      box.style.color = "blue";
      playerO = false;
    } else {
      box.innerText = "X";
      box.style.color = "red";
      playerO = true;
    }

    box.style.fontSize = "32px";
    box.disabled = true;

    checkWinner(); // ✅ Call after move
  });
});




const checkWinner = () => {
  for (let pattern of winPatterns) {
    let val1 = btns[pattern[0]].innerText;
    let val2 = btns[pattern[1]].innerText;
    let val3 = btns[pattern[2]].innerText;

    if (val1 !== "" && val2 !== "" && val3 !== "") {
      if (val1 === val2 && val2 === val3) {
        alert(`🎉 Player ${val1} wins!`);
        disableAllBoxes();
        return;
      }
    }
  }
};

const disableAllBoxes = () => {
  btns.forEach((box) => {
    box.disabled = true;
  });
}


// to reset the game 
resetbtn.addEventListener("click", () => {
  btns.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  playerO = true; // Reset player turn
});

