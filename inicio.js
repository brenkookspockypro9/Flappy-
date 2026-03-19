class Inicio extends Phaser.Scene {
    constructor() {
        super("Inicio");
    }

    preload() {
        //imagenes
        this.load.image("fondo.jpg");
        this.load.image("rana.png");
        this.load.image("pipe.png");
        this.load.image("boton.png");
    }

    create() {
        //ancho y alto
        const ancho = this.scale.width;
        const alto = this.scale.height;

        // Fondo
        this.add.image(ancho / 2, alto / 2, "fondo")
            .setDisplaySize(ancho, alto);

        // Texto
        this.add.text(ancho / 2, 200, "FLAPPY", {
            fontSize: "35px",
            fill: "#68c004",
            fontStyle: "bold",
            stroke: "#438b00",
            strokeThickness: 2,
            backgroundColor: "rgba(81, 252, 172, 0.74)"
        }).setOrigin(0.5); 

        //boton
        let boton = this.add.image(ancho / 2, alto * 0.60, "boton")
         .setScale(.08)
         .setInteractive({ useHandCursor: true });
        // Evento de clic
        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });

    }
}