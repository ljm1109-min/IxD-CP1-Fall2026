let classifier
let imageModelURL = 'https://teachablemachine.withgoogle.com/models/VNGjnTTIK/'
let video
let textLabel = "Wait please"

let screen = "start"
let bg = "#FBF3EC"
let ink = "#0F3D2A"

function setup() {
  createCanvas(480, 720)
    startClassifier()          // 기다리지 않고 뒤에서 불러오기
}

async function startClassifier() {
  classifier = await ml5.imageClassifier(imageModelURL + "model.json")

  video = createCapture({ video: { facingMode: "environment" }, audio: false })
  video.size(640, 480)
  video.hide()

  classifier.classifyStart(video, handleResult)
}
function draw() {
  if (screen === "start") {
    drawStart()
  } else {
    drawScan()
  }
}

// ---------- 1. 시작 화면 ----------
function drawStart() {
  background(bg)
  let cx = width / 2
  let cy = height / 2

  // 글씨: Style은 왼쪽 위, Spotter는 오른쪽 아래 (굵게)
  noStroke()
  fill(ink)
  textFont("Fraunces")
  textWeight(600)
  textSize(48)
  textAlign(CENTER, CENTER)
  text("Style", cx - 50, cy - 20)
  text("Spotter", cx + 30, cy + 45)

  // 돋보기 로고 (글씨 쪽으로 더 가깝게)
  drawMagnifier(cx + 42, cy - 40)

  // 아래 안내 (보통 두께)
  noStroke()
  fill(ink)
  textWeight(400)
  textSize(16)
  text("Tap to start", cx, height - 70)
}

function drawMagnifier(x, y) {
  let r = 22          // 렌즈 반지름
  let tilt = 30       // 손잡이 기울기 (세로에서 왼쪽으로 몇 도)
  let handleLen = 16  // 손잡이 길이

  // 손잡이 방향 (왼쪽 아래 대각선)
  let dx = -sin(radians(tilt))
  let dy = cos(radians(tilt))

  // 손잡이
  stroke(ink)
  strokeWeight(7)
  strokeCap(ROUND)
  line(x + dx * (r + 2), y + dy * (r + 2),
       x + dx * (r + 2 + handleLen), y + dy * (r + 2 + handleLen))

  // 렌즈 테두리
  strokeWeight(5)
  fill(bg)
  circle(x, y, r * 2)

  // 렌즈 반짝임
  strokeWeight(3)
  noFill()
  arc(x, y, 26, 26, PI + QUARTER_PI, PI + HALF_PI + QUARTER_PI)
}

// ---------- 2. 스캔 화면 ----------
function drawScan() {
  background(bg)
  if (!video) return

  // 카메라 화면 (작은 사각형 안에만)
  let fx = 70, fy = 100, fw = 340, fh = 400
  image(video, fx, fy, fw, fh, 104, 0, 432, 480)

  // 모서리 스캔 표시
  drawCorners(fx - 14, fy - 14, fw + 28, fh + 28, 30)

  // 화풍 이름 + 사각형 테두리
  let label = textLabel
  if (label === "Others") {
    label = "Show me a painting"
  }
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
  // 왼쪽 위
  line(x, y, x + len, y)
  line(x, y, x, y + len)
  // 오른쪽 위
  line(x + w, y, x + w - len, y)
  line(x + w, y, x + w, y + len)
  // 왼쪽 아래
  line(x, y + h, x + len, y + h)
  line(x, y + h, x, y + h - len)
  // 오른쪽 아래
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
  textLabel = results[0].label
}