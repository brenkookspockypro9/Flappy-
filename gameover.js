class GameOver extends Phaser.Scene{

    constructor(){
        super("GameOver");
    }

create(data){

let ancho = this.scale.width;
let alto = this.scale.height;

this.add.image(ancho / 2, alto / 2,"fondo")
.setDisplaySize(this.scale.width,this.scale.height);

this.add.text(ancho / 2, alto * 0.35,"Fallaste! Vuelve a intentarlo",{
    fontSize:"20px",
    fill:"#b43c05",
        fontStyle: "bold",
        stroke: "#611001",
        strokeThickness: 2,
    backgroundColor: "rgba(130, 185, 0, 0.81)"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.12,"Puntaje: " + data.puntos,{ 
    fontSize:"30px",
    fill:"#e0ff8b",
        fontStyle: "bold",
        stroke: "#1bb2eed2",
        strokeThickness: 4,
    backgroundColor: "rgba(38, 168, 219, 0.77)"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.78,"Haz brincar a la ranita \ntoca aqui",{
    fontSize:"20px",
    fill:"#96b800",
        fontStyle: "bold",
        stroke: "#5c8103",
        strokeThickness: 6,
        backgroundColor: "rgba(133, 228, 228, 0.84)"
}).setOrigin(0.5);

this.input.once("pointerdown",()=>{   
         this.scene.start("Juego");
        });
    }
}