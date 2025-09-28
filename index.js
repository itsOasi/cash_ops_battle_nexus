// --------------------------
// Basic p5.js setup
// --------------------------
let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;
let grid = new Grid(canvasWidth, canvasHeight)
let units = new UnitManager(grid)
let player = new Player()

async function setup() {
    grid.generateRandom(10, 10, 1, 2)
    await units.loadUnitPrototypes("unit_data.json")
    .then(_=>{
        units.unitPrototypes.units.forEach((unit)=>{
            units.textures.push({"name":unit.name, "texture":loadImage(unit.texture)})
        })
    })
    if (!units.unitPrototypes || !units.unitPrototypes.units) {
        console.error("Unit prototypes not loaded!")
        //return
    }

    console.log(units.unitPrototypes)
    units.unitPrototypes.units.forEach((unit)=>{
        player.unlockUnit(unit)
        player.addToMatch(unit.name)
    })
    createCanvas(canvasWidth, canvasHeight, WEBGL);
    frameRate(60); // smooth animation
    console.log(player.matchUnits)
    player.matchUnits.forEach((unit)=>{
        console.log(unit.name)
        let button = createButton(unit.name)
        button.position(0, 0)
        button.mousePressed(e=>{
            e.stopPropagation();
            player.selectUnit(unit.name)
        })
    })
}

function draw() {
    background(20); // dark gray background
    if (!grid.portraitMode)
        translate(-canvasWidth/4, -canvasHeight/2)
    else
        translate(-canvasWidth/2, -canvasHeight/4)
    // TODO: Draw grid, units, and animations here
    // update game state
    // units.units.forEach((unit)=>{
    //     unit.update()
    // })
    // render output
    // console.log(grid.cells)
    grid.cells.forEach((cell)=>{
        debugCell(cell) // replace with draw sprite
    })
    units.units.forEach((unit)=>{
        drawSprite(unit.getCell(), unit.tex)
    })
}

function debugCell(cell){
    push()
        // console.log(cell)
        fill(cell.r, cell.g, cell.b)
        noStroke()
        rect(cell.x*cell.w, cell.y*cell.h, cell.w, cell.h)
    pop()
}

function drawSprite(cell, tex, sel){
    push()
        // console.log(JSON.stringify(cell))
        texture(tex)
        noStroke()
        if(sel)
            stroke(255)
        rect(cell.x*cell.w, cell.y*cell.h, cell.w, cell.h)
    pop()
}

// Responsive canvas
function windowResized() {
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    resizeCanvas(canvasWidth, canvasHeight);
}

// --------------------------
// Optional: Mouse interactions
// --------------------------
function mousePressed() {
    messageBus.emit("mouseClick", {"x":mouseX, "y":mouseY})
}

document.addEventListener("touchStart", mousePressed)