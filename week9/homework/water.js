// A falling water drop. When it reaches the ground,
// a plant within 50 pixels absorbs it.
class Water {
  constructor(x, y) {
    this.pos = createVector(x, y)               // where the drop is
    this.vel = createVector(0, random(3, 5))    // falls straight down
    this.isAbsorbed = false                     // true once it reaches the ground
  }

  fall() {
    this.pos.add(this.vel)
  }

  checkGround(plants) {
    if (this.pos.y < groundY) return
    this.isAbsorbed = true
    plants.forEach((p) => {
      
      if (abs(p.pos.x - this.pos.x) < 50) {
        p.water += 1
      }
    })
  }

  display() {
    noStroke()
    fill(60, 140, 255)
    ellipse(this.pos.x, this.pos.y, 6, 12)
  }
}
