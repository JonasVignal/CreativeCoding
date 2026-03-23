let cam;

let scale = 16;
function setup() {
  createCanvas(windowWidth, windowHeight);

  cam = createCapture(VIDEO);
  cam.size(width / scale, height / scale);
  cam.hide();
  pixelDensity(1);
  rectMode(CENTER);
}

function draw() {
  background(250);

  cam.loadPixels();

  translate(scale / 2, scale / 2);

  let index = 0;

  for (let y = 0; y < cam.height; y++) {
    for (let x = 0; x < cam.width; x++) {
      let r = cam.pixels[index];
      let g = cam.pixels[index + 1];
      let b = cam.pixels[index + 2];

      let bright = (r + g + b) / 8;

      fill(random(255), random(255), random(255));
      rect(x * scale, y * scale, scale * (bright / 85), scale * (bright / 20));

      index += 4;
    }
  }

  cam.updatePixels();
  //updatePixels();
}
