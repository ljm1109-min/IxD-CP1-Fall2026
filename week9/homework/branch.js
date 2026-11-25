// One piece of a plant. The stem is the first branch.
// When a branch is fully grown, it splits into two smaller branches.
class Branch {
  constructor(start, angle, maxLength, thickness, depth) {
    
    this.start = start.copy()   // where the branch begins
    this.angle = angle          // direction in radians (-HALF_PI = straight up)
    this.length = 0             // starts with no length and grows
    this.maxLength = maxLength  // how long it can get
    this.thickness = thickness  // line weight
    this.depth = depth          // 0 = stem, 1 = first branches, 2 = next ...
    this.hasSplit = false       // each branch splits only once
  }

  // where the branch ends right now (uses cos and sin, like the pendulum)
  end() {
    return createVector(
      this.start.x + cos(this.angle) * this.length,
      this.start.y + sin(this.angle) * this.length
    )
  }

  // get longer, but never longer than maxLength
  grow(speed) {
    
    this.length = min(this.length + speed, this.maxLength)
  }

  isFullyGrown() {
    return this.length >= this.maxLength
  }

  // make two smaller branches at the tip, one to each side,
  // both bending a little toward the sun (lean)
  split(lean) {
    this.hasSplit = true
    let tip = this.end()
    let spread = random(0.3, 0.6)                    
    let len = this.maxLength * random(0.65, 0.8)    
    let thick = this.thickness * 0.7                 
 
    return [
      new Branch(tip, this.angle - spread + lean * 0.5, len, thick, this.depth + 1),
      new Branch(tip, this.angle + spread + lean * 0.5, len, thick, this.depth + 1)
    ]
  }

  display() {
    stroke(90, 60, 30)
    strokeWeight(this.thickness)
    let e = this.end()
    line(this.start.x, this.start.y, e.x, e.y)
  }
}
