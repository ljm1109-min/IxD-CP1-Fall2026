let classifier
let imageModelURL = 'https://teachablemachine.withgoogle.com/models/4A9rd8Kcz/'
let video
let textLabel = "Wait please"

async function setup() {
  createCanvas(640, 480)
  classifier = await ml5.imageClassifier(imageModelURL + "model.json", {
    flipped: true,
  })

  video = createCapture(VIDEO, { flipped: true })
  video.size(640, 480)
  video.hide()

  classifier.classifyStart(video, handleResult)
}

function draw() {
  image(video, 0, 0, width, height)
  textSize(32)
  fill(255)
  stroke(0)
  strokeWeight(4)
  text(textLabel, 10, 30)
}

function handleResult(results) {
  console.log(results)
  textLabel = results[0].label
}