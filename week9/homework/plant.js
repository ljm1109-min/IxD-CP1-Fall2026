class Plant {
  constructor(x) {
    this.pos = createVector(x, groundY)  
    this.stage = 'seed'                   
    this.water = 0                        
    this.branches = []                    
  }

  
  sprout(lean) {
    this.stage = 'growing'
    this.branches.push(new Branch(this.pos, -HALF_PI + lean, random(70, 100), 10, 0))   
  }

  
  lightAmount(sun) {
    let d = dist(this.pos.x, this.pos.y, sun.pos.x, sun.pos.y)
    
    return map(d, 300, 900, 1.5, 0.2, true) * sun.intensity   // close = 1.5, far = 0.2 (true keeps it inside this range)
  }

  
  leanToward(sun) {
    
    return map(sun.pos.x - this.pos.x, -width, width, -0.5, 0.5)
  }

  update(sun) {
    let lean = this.leanToward(sun)

    
    if (this.stage === 'seed') {
      if (this.water > 0) this.sprout(lean)
      return
    }

    
    if (this.water <= 0) return

    let speed = 0.5 * this.lightAmount(sun)   

    // count the branches first, because new ones are added inside the loop
    
    let count = this.branches.length
    for (let i = 0; i < count; i++) {
      let b = this.branches[i]
      b.grow(speed)

      
      if (b.isFullyGrown() && !b.hasSplit && b.depth < maxDepth) {
        let newBranches = b.split(lean)
        
        this.branches.push(newBranches[0], newBranches[1])
      }
    }

    
    this.water = max(this.water - 0.01, 0)   // growing uses up water little by little
  }

  display() {
    
    noStroke()
    fill(70, 45, 20)
    ellipse(this.pos.x, this.pos.y, 18, 12)


    this.branches.forEach((b) => {
      b.display()
    })

    // leaves on the last branches: green with water, brown when dry
    noStroke()
    if (this.water > 0) {
      fill(60, 170, 70)
    } else {
      fill(170, 140, 60)
    }
    this.branches.forEach((b) => {
      if (b.depth === maxDepth) {
        let e = b.end()
        circle(e.x, e.y, 6 + b.length * 0.3) 
      }  
    })
  }
}
