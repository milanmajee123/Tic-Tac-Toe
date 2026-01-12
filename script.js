

let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let msgContainer=document.querySelector(".msg-container");
let newgameBtn=document.querySelector("#new-btn");
let msg=document.querySelector("#msg");

let turno=true;
const winnerPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]

];

const resetGames=()=>{
    turno=true;
    enaableboxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box)=>{
    box.addEventListener("click",function(dets){
        console.log("box was clicked");
        if(turno===true){
            box.innerText="X";
            turno=false;
        }
        else{
            box.innerText="o";
            turno=true;

        }
        box.disabled=true;

        checkwinner();
    });
  
});




 const disableBtns=()=>{
    for(box of boxes){
        box.disabled=true;
    }
 }

 const enaableboxes=()=>{
       for(box of boxes){
        box.disabled=false;
        box.innerText=" ";
    }
 }


const showWinner=(winner)=>{
 msg.innerText=`Congratulations Winner is ${winner}`;
 msgContainer.classList.remove("hide");
 disableBtns();

};

const checkwinner=()=>{
    for(let Pattern of winnerPatterns){
        // console.log(Pattern);

        // console.log(Pattern[0],Pattern[1],Pattern[2]);

        //  console.log(boxes[Pattern[0]].innerText, 
        //     boxes[Pattern[1]].innerText,
        //     boxes[Pattern[2]].innerText);

        let pos1val=boxes[Pattern[0]].innerText;
        let pos2val =boxes[Pattern[1]].innerText;
        let pos3val=boxes[Pattern[2]].innerText;

        if(pos1val!=""&&pos2val!=""&&pos3val!=""){
            if(pos1val==pos2val && pos2val==pos3val){
                console.log("winner",pos1val);

                showWinner(pos1val)
            }
        }

    }
  

}


newgameBtn.addEventListener("click",resetGames);
resetBtn.addEventListener("click",resetGames);
