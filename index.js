// class: (ES6 feature) provides a structured and cleaner way to
// work with objects compared to traditional constructor functions.

class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  displayProduct() {
    console.log(`Product: ${this.name}`);
    console.log(`Price: ${this.price.toFixed(2)}`);
  }

  calculateTotal(salesTax) {
    return this.price + this.price * salesTax;
  }
}
const salesTax = 0.05;

const product1 = new Product("shirt", 19.99);
product1.displayProduct();
console.log(`Total Price: ${product1.calculateTotal(salesTax)}`);
