// The sun: gives light to the plants and can be dragged.
class Sun {
  constructor(x, y) {
    this.pos = createVector(x, y)   // where the sun is
    this.size = 70                  // diameter
    this.dragging = false           // true while the mouse is moving it
    this.intensity = 1              // light strength (0 = no light, 2 = double), set by the slider
  }

  // is the point (x, y) inside the sun?
  contains(x, y) {
    return dist(x, y, this.pos.x, this.pos.y) < this.size / 2
  }

  display() {
    noStroke()
    fill(255, 200, 0)
    circle(this.pos.x, this.pos.y, this.size * (0.6 + this.intensity * 0.4))   // bigger when stronger
  }
}
