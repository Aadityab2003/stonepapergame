let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg= document.querySelector("#msg");
const userscorepara= document.querySelector("#user-score");
const compScorepara= document.querySelector("#comp-score");

const gencompchoice =()=>{
    const option=["rock","paper","scissors"]
    const randidx=Math.floor(Math.random()*3);
    return option[randidx];
}
const drawgame=()=>{
    console.log("Game is Draw")
    msg.innerText="Game is Draw";
    msg.style.backgroundColor="#081b31"

}
const showwinner=(userwin, userchoice,compchoice)=>{
    if(userwin){
        userScore++;
        userscorepara.innerText=userScore;        console.log("YOU WIN!!!!!")
        msg.innerText=`YOU WIN!!!!! You ${userchoice} beats ${compchoice}   `
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        compScorepara.innerText=compScore;
        console.log("Computer Wins!!!!!")
        msg.innerText=`Computer Wins!!!!! ${compchoice} beats your ${userchoice} `
        msg.style.backgroundColor="red";
    }
}
const playGame=(userchoice)=>{
    console.log("user choice:",userchoice)
    const compchoice=gencompchoice();
    console.log("Computer choice:",compchoice)
    
    if(userchoice === compchoice){

        drawgame();
    }else{
        let userwin =true;
        if(userchoice ==="rock"){
            // scissors ,paper
          userwin= compchoice ==="paper"? false: true;
        } else if(userchoice === "paper"){
            //rock , scissors
           userwin = compchoice ==="scissors"?false : true;
        }else{
            //paper,rock
            userwin = compchoice ==="rock"? false:true;
        }
        showwinner(userwin,userchoice,compchoice);
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
    const userChoice= choice.getAttribute("id");    
    playGame(userChoice);
 });
}); 