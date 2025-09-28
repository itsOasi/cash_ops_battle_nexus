class Grid {
    constructor(canvasWidth, canvasHeight) {
        this.ww = canvasWidth
        this.wh = canvasHeight
        this.width
        this.depth
        this.cells = []
        this.cellWidth = 0
        this.portraitMode = this.wh > this.ww ? true : false
        // load ground textures
    }
    addCell(row, col, width, height, isObstacle=false){
        let cell = {
                    x: row, 
                    y: col, 
                    w: width, 
                    h: height,
                    z: 0,
                    r: Math.floor(col*(255/this.width)),
                    g: Math.floor(row*(255/this.depth)),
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
        this.scaleX = this.ww/this.width
        this.scaleY = this.wh/this.depth
        this.cellWidth = this.portraitMode ? this.scaleX : this.scaleY;
        // console.log(this.cellWidth)
        for (let row=0; row<=this.depth-1; row++){
            for (let col=0; col<=this.width-1; col++){
                this.addCell(row, col, this.cellWidth, this.cellWidth)
            }
        }            
    }
    getClickedCell(mouseX, mouseY){
        if (this.portraitMode && (mouseY <= this.wh*.25 || mouseY >= this.wh*.75  ))
            return
        if (!this.portraitMode && (mouseX <= this.ww*.25 || mouseX >= this.ww*.75  ))
            return
        if (this.portraitMode) mouseY -= this.wh*.25
        if (!this.portraitMode) mouseX -= this.ww*.25
        let row = Math.floor(mouseX/this.cellWidth)
        let col = Math.floor(mouseY/this.cellWidth)
        // this.cells.forEach(cell=>{
        //     if (mouseX >= cell.x * this.cellWidth && mouseX <= (cell.x * this.cellWidth)+this.cellWidth){
        //         if (mouseY >= cell.y * this.cellWidth && mouseX <= (cell.y * this.cellWidth)+this.cellWidth){
        //             row = cell.y
        //             col = cell.x
        //         }
        //     }
            console.log(mouseX, row, mouseY, col, this.cellWidth)
        // })
        return {"row":row, "col":col}
    }
}

class Unit{
    constructor(unitPrototype, spawnX=0, spawnY=0, gridSize=100){
        this.proto = unitPrototype
        this.tex
        this.col = spawnX;
        this.row = spawnY;
        this.gs = gridSize;
        this.health
        this.maxHealth = this.proto.maxHealth
        this.target
        // composite behaviorals
        this.behaviors = this.proto.behaviors
        /*this.movePattern // movement speed and direction, flight (ignores obstacles and infra)
        this.attackPattern // attack range or direction, damage amount, critical hits and chance
        this.buffPattern // increases stats of self and nearby units
        this.infraPattern // increases in-game3 player stats (coins, xp, base damage)*/
    }
    update(){
        // call behavior update functions
        this.behaviors.forEach((behavior)=>{
            
        })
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
        this.textures = []
        this.grid = grid
        this.unitPrototypes
        this.addUnit = this.addUnit.bind(this);
        messageBus.on("unitSpawnRequest", this.addUnit)
    }
    
    addUnit(coord){
        let cell = this.grid.getClickedCell(coord.x, coord.y)
        let unit = new Unit(player.selectedUnit, cell.row, cell.col, grid.cellWidth)
        this.textures.forEach(tex=>{
            if (tex.name == unit.proto.name)
                unit.tex = tex.texture
        })
        this.units.push(unit)
        messageBus.off("mouseClick")
        // console.log(this.units)
    }
    remUnit(coord){}
    getUnitsAround(coord, rad){}
    isCellEmpty(coord){}
    updateAll(grid){
        this.units.update(grid)
    }
    async loadUnitPrototypes(url){
        try{
            let response = await fetch(url)
            let protos = await response.json()
            this.unitPrototypes = protos
            console.log(this.unitPrototypes)
            return this.unitPrototypes
        } catch {
            console.log("failed to get unit data")
        }
    }
    getUnitPrototype(name){
        let proto = {}
        console.log(this.unitPrototypes)
        this.unitPrototypes.units.forEach((unit)=>{
            if (unit.name == name){
                proto = unit
            }
        })
        return proto
    }
}

class Player{
    constructor(){
        this.unlockedUnits = []
        this.matchUnits = []
        this.selectedUnit = null
        this.gold = 1000 // match currency to place units
        this.diam = 100 // currency to unlock new units
        this.xp = 0 // upgrades units, for both the player and the AI
    }
    
    save(){} // serialize to localStorage
    load(){} // get from localStorage
    unlockUnit(unitPrototype){
        this.unlockedUnits.push(unitPrototype)
        console.log(unitPrototype.name + " unlocked")
    }
    addToMatch(name){
        this.unlockedUnits.forEach(unit => {
            if (this.matchUnits.includes(unit)){
                console.log(unit.name + " already in lineup")
                return
            }
            if (unit.name == name) {
                this.matchUnits.push(unit)
                console.log(this.matchUnits)
                console.log(unit.name+" added to lineup")
            }
        })
    }
    selectUnit(unitName){
        this.matchUnits.forEach(unit=>{
            if (unit.name == unitName){
                this.selectedUnit = unit
                messageBus.on("mouseClick", (data)=>{messageBus.emit("unitSpawnRequest", data)})
                console.log(unit.name+" selected")
            }
        })
    }
}

class UI{
    constructor(schema){
        this.name = schema.name
        this.schema = schema
        this.buttons = []
        this.text = []
    }
    
    addButton(name, callback, x, y, w, h){}
    addLabel(name, text, x, y, w, h){}
    show(){
        
    }
    hide(){}
}