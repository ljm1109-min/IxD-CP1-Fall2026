let plants = []      // all the plants
let drops = []       // falling water drops
let sun              // the sun
let groundY          // where the ground starts
let numPlants = 5    // how many seeds to plant
let maxDepth = 4     // how many times a branch can split

let sunSlider        // controls how strong the sunlight is

function setup() {
  createCanvas(800, 600)
  groundY = height - 80

  sun = new Sun(width * 0.2, 100)   // start the sun on the upper left

  sunSlider = createSlider(0, 2, 1, 0.1)   // min 0, max 2, start at 1, steps of 0.1 (appears below the canvas)

  plantSeeds()
}

// place the seeds evenly along the ground (also used to replant)
function plantSeeds() {
  plants = []
  for (let i = 0; i < numPlants; i++) {
   
    let x = map(i, 0, numPlants - 1, 100, width - 100)
    plants.push(new Plant(x))
  }
}

function draw() {
  background(200, 230, 255)   // sky

  sun.intensity = sunSlider.value()   // the slider sets the sun's strength
  sun.display()

  // move and draw the water drops
  drops.forEach((d) => {
    d.fall()
    d.checkGround(plants)
    d.display()
  })
  
  drops = drops.filter((d) => !d.isAbsorbed)   // keep only the drops still falling

  // ground
  noStroke()
  fill(120, 90, 60)
  rect(0, groundY, width, height - groundY)

  // grow and draw each plant
  plants.forEach((p) => {
    p.update(sun)
    p.display()
  })

  // instructions
  noStroke()
  fill(0)
  textSize(14)
  text('Sunlight: ' + sunSlider.value() + '   |   drag the sun   |   click the sky to rain   |   press R to replant', 12, 24)
}

// make 10 drops around (x, y)
function rain(x, y) {
  for (let i = 0; i < 10; i++) {
    drops.push(new Water(x + random(-30, 30), y + random(-20, 20)))
  }
}

// press on the sun to drag it, or click the sky to make it rain
function mousePressed() {
  if (sun.contains(mouseX, mouseY)) {
    sun.dragging = true
  } else if (mouseY > 0 && mouseY < groundY && mouseX > 0 && mouseX < width) {
    rain(mouseX, mouseY)
  }
}

// move the sun while dragging (it stays in the sky)

function mouseDragged() {
  if (sun.dragging) {
    
    sun.pos.x = constrain(mouseX, 0, width)
    sun.pos.y = constrain(mouseY, 40, groundY - 150)
  }
}

function mouseReleased() {
  sun.dragging = false
}

// press R to plant new seeds

function keyPressed() {
  if (key === 'r' || key === 'R') {
    plantSeeds()
  }
}
