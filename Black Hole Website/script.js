
// -----------------------
let stars = [];
const starCount = 800;
const speed = 20;

function setup(){
    const canvas = createCanvas(window.innerWidth, window.innerHeight);

    // ⭐ FIXED: REMOVE parent('starfield')
    canvas.position(0, 0);
    canvas.style('z-index', '0');
    canvas.style('pointer-events', 'none');

    for (let i = 0; i < starCount; i++){
        stars.push({
            x: random(-width, width),
            y: random(-height, height),
            z: random(width)
        });
    }
}

function draw(){
    background(0);
    translate(width/2, height/2);

    for (let s of stars){
        s.z -= speed;
        if (s.z < 1){
            s.x = random(-width, width);
            s.y = random(-height, height);
            s.z = width;
        }

        let sx = (s.x / s.z) * (width / 2);
        let sy = (s.y / s.z) * (height / 2);

        let r = map(s.z, 0, width, 5, 0);

        noStroke();
        fill(255);
        ellipse(sx, sy, r, r);
    }
}

function windowResized(){
    resizeCanvas(window.innerWidth, window.innerHeight);
}
