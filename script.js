let boxes = document.querySelectorAll('.box');
let resetButton = document.querySelector('.reset');
let winModal=document.querySelector('.overscreen');
let winMassagecontent = document.querySelector('#winMassage');
let playAgain = document.querySelector('#playagain');
let ting=new Audio('./Asset/ting.mp3');
let winnersound=new Audio('./Asset/winner.mp3');
let turnIndigator=document.querySelector('.info');
let isGameover=false;

let turn="X";

const changeTurn=()=>{
    turn = turn ==="X"?"0":"X";
};

let checkwin = ()=>{
    const win=[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6],
    ];

    for(let i=0;i<win.length;i++){
        let index=win[i];
        if(
            boxes[index?.[0]].innerHTML === boxes[index?.[1]]?.innerHTML &&
            boxes[index?.[1]].innerHTML === boxes[index?.[2]]?.innerHTML &&
            boxes[index?.[0]].innerHTML !==''
        ){
            let winner =boxes[index?.[0]].innerHTML;
            turnIndigator.innerHTML = `${winner} won`;
            isGameover=true;
            winnersound.play();

            winMassagecontent.innerText = `Player ${winner} Wins! 🎉`;
            winModal.style.display = 'flex';
            playAgain.addEventListener('click',resetFunction);
            

        } 
    }
};

for(let i = 0; i < boxes.length; i++){
    boxes[i].addEventListener('click',(e)=>{

        if(e.target.innerHTML ==='' && !isGameover){
           e.target.innerHTML =turn;
           changeTurn(); 
           turnIndigator.innerHTML = `Turn for ${turn}`;
           ting.play();
           checkwin();
           checkdraw();
        }
        
    });
    
}

const resetFunction=()=>{
        for(let i = 0; i < boxes.length; i++){
        boxes[i].innerHTML ='';
       }
    turn="X";
    isGameover=false;
    turnIndigator.innerHTML = `Turn for ${turn}`;
    winModal.style.display = 'none';
};

resetButton.addEventListener('click',()=>{
    resetFunction();
});

const checkdraw=()=>{
       let anyblockEmpty=false;
       for(let i=0;i<boxes.length;i++){
        if(boxes[i].innerHTML===''){
            anyblockEmpty=true;
            break;
        }
    }

    if(anyblockEmpty){
        return;
    }

    if(!anyblockEmpty && !isGameover){
            winMassagecontent.innerText = `It's a Draw! 🤝`;
            winModal.style.display = 'flex';
            playAgain.addEventListener('click',resetFunction);
            winnersound.play();
    }
};