let img;
let x,y,px_x,px_y;
let flipped=false;
let charactor = []; 
let currentIndex = 0; 
let button;
function setup() {
  createCanvas(800, 800);
  rectMode(CENTER);
  imageMode(CENTER)
//   初期設定
  px_x=img.width*0.4;
  px_y=img.height*0.4;
  
  x=0;
  y=-120;
  count=0;
  
//   キャラ選択ボタン
  // button=createButton("キャラ変更");
  // button.mousePressed(change_charactor);
}

function draw() {
  background(255);

  // img=charactor[currentIndex],
  translate(width/2,height/2);
  
  if(flipped==true){
      scale(-1, 1)
  }else{
    scale(1, 1)
  }

  image(img, x, y, px_x, px_y);
  rotate(PI/2);
  image(img, x, y, px_x, px_y);
  rotate(PI/2);
  image(img, x, y, px_x, px_y);
  rotate(PI/2);
  image(img, x, y, px_x, px_y);
  rect(0,0,50,50);

  if(frameCount%30==0){
      flipped=!flipped
  }
}

function preload(){
  img=loadImage ("doraemon.jpg");
}

function change_charactor(){
    currentIndex++;
  
  // 配列の最後までいったら、先頭（0番目）に戻る
  if (currentIndex >= charactor.length) {
    currentIndex = 0;
  }
} 
