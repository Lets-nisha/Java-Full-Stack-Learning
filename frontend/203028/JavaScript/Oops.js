class Mobile {
  constructor(brand, model, price) {
    this.brand = brand;
    this.model = model;
    this.price = price;
  }
  display() {
    console.log(`Brand: ${this.brand},  Model: ${this.model}, Price: ${this.price}`);
  }
}

let lava = new Mobile("Lava", "Z1", 2500);
lava.display();

let samsung = new Mobile("Samsung", "Galaxy S21", 7999);
samsung.display();

let vivo = new Mobile("Vivo", "V20", 1999);
vivo.display();