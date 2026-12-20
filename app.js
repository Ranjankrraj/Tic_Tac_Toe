let box= document.querySelectorAll(".box");
let resetbtn= document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector('.msg-container');
let msg = document.querySelector("#msg");

let turn0=true; // playerX,player0
let arrwinning = [[0,1,2], [3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
// console.log(arrwinning); //esko print karana ka need nahi hai
const disableBox = () => {
    for ( let b of box){
        b.disabled = true;
    }
};
const enableBox = () => {
    for ( let b of box){
        b.disabled = false;
        b.innerText = "";
    }
};
const resetgame =() => {
    turn0= true;
    enableBox();
    msgcontainer.classList.add("hide");
}

box.forEach((box) => {
    box.addEventListener("click",() =>{
        console.log("box was clicked");
        if(turn0===true) // player o ka turn
        { box.innerText="O";
            box.style.color = "#38bdf8";

            turn0=false;
        } else{
            box.innerText ="X";
            box.style.color = "#f472b6";
            turn0=true;
        }
        box.disabled = true;
        checkWinner();
    });
});
const showWinner =(winner) => {
msg.innerText =`Congraturation , winner is ${winner} `;
msgcontainer.classList.remove("hide");
disableBox();
};
const checkWinner = () =>{
    for (const pattern of arrwinning) {
        // console.log(box[pattern[0]]); //not working
        let pos1val =box[pattern[0]].innerText;
        let pos2val = box[pattern[1]].innerText;
        let pos3val = box[pattern[2]].innerText;

        if( pos1val !="" && pos2val != "" && pos3val != ""){
            if(pos1val=== pos2val && pos2val===pos3val){
            console.log("winner",pos1val);
            showWinner(pos1val);
            return;
            }
    }
    } 

    // Step 2: Draw check
    let isDraw = true;

    for (let b of box) {
        if (b.innerText === "") {
            isDraw = false;
            break;
        }
    }

    // Step 3: Display Draw
    if (isDraw) {
        console.log("Match is Draw! Play Again");

        msg.innerText = "Match is Draw! Play Again";
        msgcontainer.classList.remove("hide");
        disableBox();
    }};
newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);