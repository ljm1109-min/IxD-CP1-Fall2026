let classifier
let imageModelURL = 'https://teachablemachine.withgoogle.com/models/VNGjnTTIK/'
let video
let textLabel = "Show me a painting"

let screen = "start"
let bg = "#FBF3EC"
let ink = "#0F3D2A"

function setup() {
  createCanvas(480, 720)


  video = createCapture({ video: { facingMode: "environment" }, audio: false })
  video.size(640, 480)
  video.hide()

  startClassifier()        
}

async function startClassifier() {
  classifier = await ml5.imageClassifier(imageModelURL + "model.json")
  classifier.classifyStart(video, handleResult)
}

function draw() {
  if (screen === "start") {
    drawStart()
  } else {
    drawScan()
  }
}


function drawStart() {
  background(bg)
  let cx = width / 2
  let cy = height / 2

 
  noStroke()
  fill(ink)
  textFont("Fraunces")
  textWeight(600)
  textSize(48)
  textAlign(CENTER, CENTER)
  text("Style", cx - 50, cy - 20)
  text("Spotter", cx + 30, cy + 45)

  
  drawMagnifier(cx + 42, cy - 40)

 
  noStroke()
  fill(ink)
  textWeight(400)
  textSize(16)
  text("Tap to start", cx, height - 70)
}

function drawMagnifier(x, y) {
  let r = 22          
  let tilt = 30       
  let handleLen = 16  

  
  let dx = -sin(radians(tilt))
  let dy = cos(radians(tilt))

 
  stroke(ink)
  strokeWeight(7)
  strokeCap(ROUND)
  line(x + dx * (r + 2), y + dy * (r + 2),
       x + dx * (r + 2 + handleLen), y + dy * (r + 2 + handleLen))

  strokeWeight(5)
  fill(bg)
  circle(x, y, r * 2)

  strokeWeight(3)
  noFill()
  arc(x, y, 26, 26, PI + QUARTER_PI, PI + HALF_PI + QUARTER_PI)
}

function drawScan() {
  background(bg)
  if (!video) return

  let fx = 70, fy = 100, fw = 340, fh = 400
  image(video, fx, fy, fw, fh, 104, 0, 432, 480)

  drawCorners(fx - 14, fy - 14, fw + 28, fh + 28, 30)

  let label = textLabel
 
  textFont("Fraunces")
  textSize(30)
  textAlign(CENTER, CENTER)
  let boxW = textWidth(label) + 60
  rectMode(CENTER)
  noFill()
  stroke(ink)
  strokeWeight(2)
  rect(width / 2, 590, boxW, 68)

  noStroke()
  fill(ink)
  text(label, width / 2, 590)
}

function drawCorners(x, y, w, h, len) {
  stroke(ink)
  strokeWeight(5)
  strokeCap(ROUND)
  noFill()
  line(x, y, x + len, y)
  line(x, y, x, y + len)
  line(x + w, y, x + w - len, y)
  line(x + w, y, x + w, y + len)
  line(x, y + h, x + len, y + h)
  line(x, y + h, x, y + h - len)
  line(x + w, y + h, x + w - len, y + h)
  line(x + w, y + h, x + w, y + h - len)
}

function mousePressed() {
  if (screen === "start") {
    screen = "scan"
  }
}

function handleResult(results) {
  console.log(results)


  let bestStyle = results.find(r => r.label !== "Others")
  let others = results.find(r => r.label === "Others")

  if (others && others.confidence > 0.8) {
    textLabel = "Others"
  } else {
    textLabel = bestStyle.label
  }
}
