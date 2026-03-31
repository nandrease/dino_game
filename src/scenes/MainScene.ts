import Phaser from "phaser";

export default class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#2d2d2d");

    this.add
      .text(400, 300, "Phaser 3 Starter", {
        fontFamily: "Arial",
        fontSize: "42px",
        color: "#ffffff"
      })
      .setOrigin(0.5);

    this.add
      .text(400, 350, "Ready for your dino game", {
        fontFamily: "Arial",
        fontSize: "20px",
        color: "#8be9fd"
      })
      .setOrigin(0.5);
  }
}

