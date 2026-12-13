# Art Style Explorer — Project Proposal

Min Lee · Dec 8, 2026
https://ljm1109-min.github.io/IxD-CP1-Fall2026/week12/homework/

## Concept

Art Style Explorer is an art-history companion for kids: point a phone camera at any painting and it shows how close the painting is to four styles — Baroque, Impressionism, Cubism and Pop Art.

- **Who it's for:** my daughter, who loves art history, and kids like her.
- **The controller:** a real painting — a page in an art book, a print or framed picture at home, or the child's own drawing. Nothing is uploaded; the physical picture held in front of the camera drives the experience.
- **What it shows:** a confidence bar for each style, because styles can blend and the mix is part of the learning.
- **Built with:** p5.js and an ml5.js image classifier trained in Teachable Machine; it runs in a phone browser with the rear camera.

## Storyboard

Six frames follow one child from a question at home to a style hunt in the museum; frames 1–5 are the prototype, frame 6 is the future vision.

![Hand-drawn storyboard, six frames](images/storyboard-sketch.jpg)

1. **What style is this?** She wonders about a painting on the wall at home.
2. **Hold it up.** She points the phone camera at the painting.
3. **Instant answer.** The screen names the closest style.
4. **See the mix.** Bars show how close the painting is to each style (example: Impressionism 82%, Baroque 10%, Cubism 5%, Pop Art 3%).
5. **Mine is Pop Art!** She tries her own drawing and sees which style it leans toward.
6. **Someday: in the museum.** The same app turns a museum visit into a style hunt.

## Styles and training data

The four styles were chosen because they look clearly different in colour, light and shape, so a small model can tell them apart.

| Class | What the model can see | Training examples (current) |
| --- | --- | --- |
| Baroque | Dark backgrounds, strong light-and-shadow contrast, dramatic figures | Caravaggio *The Musicians*, Rembrandt *Aristotle with a Bust of Homer*, Vermeer *Young Woman with a Water Pitcher*, Rubens *Self-Portrait*, Velázquez *Las Meninas* and *Juan de Pareja* |
| Impressionism | Bright pastel colour, short broken brushstrokes, outdoor light | Monet *Bridge over a Pond of Water Lilies*, *La Grenouillère*, *Woman with a Parasol*; Degas *The Star*; Pissarro, Sisley, Chase |
| Cubism | Objects broken into angular facets, muted browns and greys | Braque *Violin and Pitcher*, Gris *Portrait of Pablo Picasso*, Picasso works |
| Pop Art | Saturated primary colours, bold black outlines, halftone dots | Lichtenstein *Girl with Hair Ribbon*, *Blam*; Warhol, Haring, Indiana |
| Nothing (to add) | No painting in view: wall, desk, hands, a covered camera | Webcam samples |

Each class now has 6–7 images. Rejected on purpose: Van Gogh and Seurat (Post-Impressionism blurs the Impressionism class) and Picasso's *Le Rêve* (flat colour and outlines read as Pop Art).

## Prototype progress

The first Teachable Machine model is trained and already reacts to a real painting: a framed portrait from home read as Baroque 99% on the webcam.

![Teachable Machine with four style classes; a framed portrait on the webcam reads Baroque 99%](images/teachable-machine-test.jpg)

How it works:

1. A real painting is held in front of the camera.
2. p5.js captures the video (`createCapture`); on a phone it uses the rear camera.
3. The Teachable Machine model, loaded with ml5.js `imageClassifier`, scores every frame.
4. The screen shows a confidence bar for each style, or a "show me a painting" prompt when Nothing wins.

Already working: a p5.js + ml5.js sketch with an earlier Teachable Machine model (Mouse / Phone / Pencil case / Nothing) runs and shows live labels, so the code only needs the new model URL and the bar display.

Observed so far: the portrait in the test is probably not Baroque, which suggests the model is reacting to dark tone and an old frame more than to style. With the camera covered, the model still chose Baroque 55%, because there is no Nothing class yet.

## p5.js + ml5.js prototype

The first prototype runs the trained model in p5.js and writes the closest style on the live webcam image, for example "Baroque".

![p5.js sketch running: a framed portrait held to the webcam is labelled Baroque](images/p5-prototype.jpg)

- Model: [Teachable Machine model](https://teachablemachine.withgoogle.com/models/4A9rd8Kcz/) with four classes (Baroque, Impressionism, Cubism, Pop Art)
- Sketch: [p5.js sketch](https://editor.p5js.org/ljm1109-min/full/pVsH-ohXg)
- Libraries: p5.js 2 and ml5.js 1.4.0

```javascript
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
```

Next version: show all four styles as bars (storyboard frame 4) and add a Nothing class.

## Questions for the 1:1

- Does holding up a real painting meet the brief of an experience controlled by real-world objects?
- Should I keep four styles, or narrow to three for better accuracy?
- Is it a problem that the model may learn colour and mood rather than true style?
- Should I add a Nothing class? Without it, the model still picks a style when no painting is in view (Baroque 55% with the camera covered).
