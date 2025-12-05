let stars = [];

function setup() {
  createCanvas(400, 400);
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3),
      speed: random(0.5, 2)
    });
  }
  blendMode(LIGHTEST);
  angleMode(DEGREES);
}

function draw() {
  background(133, 116, 164);
  
  // Animate stars
  for (let star of stars) {
    fill(255);
    noStroke();
    ellipse(star.x, star.y, star.size);
    star.x += star.speed;
    if (star.x > width) {
      star.x = 0;
      star.y = random(height);
    }
  }

  // Your static drawing code
  strokeWeight(1);
  fill(0);
  text("(" + mouseX + ", " + mouseY + ")", mouseX, mouseY);

  // arc1
  push();
  stroke(158, 158, 158);
  strokeWeight(8);
  noFill();
  arc(150, 0, 60, 100, 100, 220);
  // arc2
  translate(16, 1);
  stroke(158, 158, 158);
  strokeWeight(8);
  noFill();
  arc(100, 80, 90, 80, 310, 45);
  pop();
}