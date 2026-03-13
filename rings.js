// olympics rings with p5.js

function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(255, 255, 255);
  noFill();
   // blue ring 
   stroke(0, 126, 204); 
   ellipse(50, 55, 100);
   // yellow ring 
    stroke (249,172,49);
   ellipse(100,100,100);
   //green ring
   stroke(0,159,61);
   ellipse(210,100,100);
   //black ring
   stroke(0,0,0);
   ellipse(160,55,100);
   //red ring
   stroke (223,0,36);
   ellipse(271,55,100);
}
