class Grid {
    constructor(canvasWidth, canvasHeight) {
        this.ww = canvasWidth
        this.wh = canvasHeight
        this.width
        this.depth
        this.cellWidth
        this.cells = []
        // load ground textures
    }
    addCell(row, col, width, height, isObstacle=false){
        let cell = {
                    x: row, 
                    y: col, 
                    w: width, 
                    h: height,
                    z: 0,
                    r: Math.floor(col*(255/this.depth)),
                    g: Math.floor(row*(255/this.width)),
                    b: 0,
                    o: isObstacle
                }
            //console.log(cell)
            this.cells.push(cell)
    }
    generateRandom(width, depth, maxHeight, numObstacles){
        this.width = width
        this.depth = depth
        this.cells = []
        for (let row=0; row<=this.depth-1; row++){
            for (let col=0; col<=this.width-1; col++){
                let scaleX = window.innerWidth/this.width
                let scaleY = window.innerHeight/this.depth
                // console.log(scaleX+" "+scaleY)
                this.addCell(row, col, scaleX, scaleY)
                this.cellWidth = scaleX
            }
        }            
    }
}

class Unit{
    constructor(texture, spawnX=0, spawnY=0, gridSize=100){
        this.tex = loadImage(texture);
        this.col = spawnX;
        this.row = spawnY;
        this.gs = gridSize;
        this.health
        this.maxHealth
        this.target
        // composite behavioral attributes
        this.movePattern // movement speed and direction, flight (ignores obstacles and infra)
        this.attackPattern // attack range or direction, damage amount, critical hits and chance
        this.buffPattern // increases stats of self and nearby units
        this.infraPattern // increases in-game3 player stats (coins, xp, base damage)
    }
    update(){
        // call attribute update functions
    }
    getCell(){
        let cell = {
                    x: this.col, 
                    y: this.row, 
                    w: this.gs, 
                    h: this.gs,
                    z: 0
                }
        return cell
    }
    
}

class UnitManager{
    constructor(grid){
        this.units = []
        this.grid = grid
    }
    addUnit(unit, row, col){}
    remUnit(row, col){}
    getUnitsAround(row, col, rad){}
    isCellEmpty(row, col){}
    updateAll(){}
}

class Player{
    constructor(){
        this.unlockedUnits = []
        this.matchUnits = []
        this.gold = 1000 // match currency to place units
        this.diam = 100 // currency to unlock new units
        this.xp = 0 // upgrades units, for both the player and the AI
    }
    
    save(){} // serialize to localStorage
    load(){} // get from localStorage
    
}

class UI{
    constructor(name){
        this.name
        this.buttons = []
        this.text = []
    }
    
    addButton(name, callback, x, y, w, h){}
    addLabel(name, text, x, y, w, h){}
    show(){}
    hide(){}
}


// --------------------------
// Basic p5.js setup
// --------------------------
let canvasWidth = window.innerWidth;
let canvasHeight = window.innerHeight;
let grid
let units = []
let tex

function preload(){
    // loads all sprites for characters and environments
}

function setup() {
    createCanvas(canvasWidth, canvasHeight, WEBGL);
    frameRate(60); // smooth animation
    grid = new Grid(canvasWidth, canvasHeight)
    grid.generateRandom(10, 10, 1, 2)
    //console.log("cells: "+grid.cells)
    soldier = new Unit("Soldier.png", 0, 0, grid.cellWidth)
    units.push(soldier)
}

function draw() {
    background(20); // dark gray background
    translate(-canvasWidth/2, -canvasHeight/4)
    // TODO: Draw grid, units, and animations here
    // read user input
    // update game state
    units.forEach((unit)=>{
        unit.update()
    })
    // render output
    grid.cells.forEach((cell)=>{
        debugCell(cell) // replace with draw sprite
    })
    units.forEach((unit)=>{
        drawSprite(unit.getCell(), unit.tex)
    })
}

function debugCell(cell){
    push()
    // console.log(cell)
    fill(cell.r, cell.g, cell.b)
    noStroke()
    rect(cell.x*cell.w, cell.y*cell.w, cell.w, cell.h)
    pop()
}

function drawSprite(cell, tex, sel){
    push()
    // console.log(JSON.stringify(cell))
    texture(tex)
    noStroke()
    if(sel)
        stroke(255)
    rect(cell.x*cell.w, cell.y*cell.w, cell.w, cell.h)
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
    let col = Math.floor(mouseX / grid.cellWidth);
    let row = Math.floor(mouseY / grid.cellWidth);
    console.log(`Grid clicked: row ${row}, col ${col}`);
}

document.addEventListener("touchStart", mousePressed)