let score =(JSON.parse(localStorage.getItem('score'))) || {
  wins:0,lose:0,tie:0
};
let user = '';
let comprand = '';
let res='';
function rand(){
  let randomNum = Math.random();
  console.log(randomNum);
  if(randomNum >= 0 && randomNum <= 1/3){
    comprand = 'rock'; console.log(comprand)
  }else if(randomNum > 1/3 && randomNum <= 2/3){
    comprand = 'paper';console.log(comprand)
  }else{
    comprand = 'scissor';console.log(comprand)} 
  return comprand;
  }
function move(user){
  if(user === 'rock'){
    if(comprand === 'rock'){
      console.log('tie, computer slected ',comprand,' you selected ',user);
      score.tie+=1;
      res='TIE';
    }else if(comprand === 'paper'){
      console.log('computer won,computer selected ',comprand,' you selected ',user);
      score.lose+=1;
      res='LOSE';
    }else{
      console.log('u won,computer selected ',comprand,' you selected ',user);
      score.wins+=1
      res='WON';
    }
    }else if(user === 'paper'){
    if(comprand === 'paper'){
      console.log('tie, computer selected ',comprand,' you selected ',user);
      score.tie+=1;
      res='TIE';
    }else if(comprand ==='scissor'){
      console.log('computer won, computer selected ',comprand,' you selected ',user);
      score.lose+=1;
      res='LOSE';
    }else{
      console.log('u won, computer selected ',comprand,' you selected ',user);
      score.wins+=1;
      res='WON';
    }
  }else{
    if(comprand === 'scissor'){
      console.log('tie, computer selected ',comprand,' you selected',user);
      score.tie+=1;
      res='TIE';
    }else if(comprand === 'rock'){
      console.log('computer won, computer selected ',comprand,' you selected ',user);
      score.lose+=1;
      res='LOSE';
    }else{
      console.log('u won, computer selected ',comprand,' you selected ',user);
      score.wins+=1;
      res='WON';
    } 
  }console.log(score);
  localStorage.setItem('score',JSON.stringify(score));
  document.querySelector(".jschoice").innerHTML=res;
  document.querySelector('.result').innerHTML=`YOU <img src="images/${user}-emoji.png" class="mov1"> COMPUTER <img src="images/${comprand}-emoji.png" class="mov1">`;
  document.querySelector(".jsscore").innerHTML=`WINS=${score.wins},LOSE=${score.lose},TIE=${score.tie}`;
}
function rset(){
  score={
  wins:0,lose:0,tie:0
  };localStorage.removeItem('score');
  let score1=localStorage.getItem('score');
  document.querySelector(".jsscore").innerHTML=score1
}
let intval;
let autop=false;
function au(){
  if(autop){
    user=rand();
    intval=setInterval(function(){
      user=rand;
      move(user);
  },3000);
  autop=true;
  }else{
    clearInterval(intval);
    autop=false;
  }
}