let circles = [];
let faceMesh;
let video;
let faces = [];
let options = { maxFaces: 1, refineLandmarks: false, flipHorizontal: false };

function preload() {
  // Load the faceMesh model
  faceMesh = ml5.faceMesh(options);
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  video = createCapture(VIDEO);
  video.size(windowWidth, windowHeight);
  video.hide();
  faceMesh.detectStart(video, gotFaces);

  for (let i = 0; i < 100; i++) {
    let myJSON = {
      x: random(0, width),
      y: random(0, height),
      xdir: random(-1, 1),
      ydir: random(-1, 1),
      size: random(10, 30),
      color: color("#FF69B4"),
    };

    circles.push(myJSON);
  }
}

function draw() {
  push();        //these three lines mirror the picure, for easier eating
  translate(width, 0);  
  scale(-1, 1);
 
  image(video, 0, 0, width, height);
  filter(INVERT);
  let mouthX, mouthY;

  for (let i = 0; i < faces.length; i++) {
    let face = faces[i];

    
    let upperLip = face.keypoints[13];
    let lowerLip = face.keypoints[14];
    mouthX = (upperLip.x + lowerLip.x) / 2;
    mouthY = (upperLip.y + lowerLip.y) / 2;

    for (let j = 0; j < face.keypoints.length; j++) {
      let keypoint = face.keypoints[j];
      fill(random(255), random(255), random(255));
      noStroke();
      circle(keypoint.x, keypoint.y, 9);
    }
  }

 
  for (let i = circles.length - 1; i >= 0; i--) {
    let obj = circles[i];

    obj.x += obj.xdir;
    obj.y += obj.ydir;

    if (obj.x > width || obj.x < 0) obj.xdir *= -1;
    if (obj.y > height || obj.y < 0) obj.ydir *= -1;

   
    if (
      mouthX > obj.x &&
      mouthX < obj.x + obj.size &&
      mouthY > obj.y &&
      mouthY < obj.y + obj.size
    ) {
      circles.splice(i, 1); 
      continue; 
    }

    fill(obj.color);

     noStroke();
    circle(obj.x, obj.y, obj.size, obj.size);
  }
}

function gotFaces(results) {
  faces = results;
}
