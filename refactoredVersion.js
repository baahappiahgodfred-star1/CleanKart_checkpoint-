// =================================
// REFACTORED VERSION
// =================================


// ============================
// Builder Pattern
// ============================

class Product {

    constructor(name, price, quantity) {
  
      this.name = name;
      this.price = price;
      this.quantity = quantity;
    }
  }
  
  
  class ProductBuilder {
  
    constructor() {
  
      this.name = "";
      this.price = 0;
      this.quantity = 1;
    }
  
    setName(name) {
  
      this.name = name;
  
      return this;
    }
  
    setPrice(price) {
  
      this.price = price;
  
      return this;
    }
  
    setQuantity(quantity) {
  
      this.quantity = quantity;
  
      return this;
    }
  
    build() {
  
      return new Product(
        this.name,
        this.price,
        this.quantity
      );
    }
  }
  
  
  // ============================
  // Strategy Pattern
  // ============================
  
  class NoDiscount {
  
    apply(total) {
  
      return total;
    }
  }
  
  
  class PercentageDiscount {
  
    constructor(percent) {
  
      this.percent = percent;
    }
  
    apply(total) {
  
      return total -
        (total * this.percent) / 100;
    }
  }
  
  
  // ============================
  // Observer Pattern
  // ============================
  
  class NotificationService {
  
    notify(message) {
  
      console.log(
        "🔔 Notification:",
        message
      );
    }
  }
  
  
  // ============================
  // Shopping Cart
  // ============================
  
  class ShoppingCart {
  
    constructor(discountStrategy) {
  
      this.items = [];
  
      this.discountStrategy =
        discountStrategy;
  
      this.notificationService =
        new NotificationService();
    }
  
    addItem(product) {
  
      this.items.push(product);
  
      this.notificationService.notify(
        `${product.name} added to cart`
      );
    }
  
    removeItem(name) {
  
      this.items =
        this.items.filter(
          item => item.name !== name
        );
  
      console.log(
        `${name} removed`
      );
    }
  
    calculateTotal() {
  
      let total = 0;
  
      for (let item of this.items) {
  
        total +=
          item.price * item.quantity;
      }
  
      return this.discountStrategy.apply(
        total
      );
    }
  
    viewCart() {
  
      console.log("\n🛒 Shopping Cart:");
  
      this.items.forEach(item => {
  
        console.log(
          `${item.name} x${item.quantity} = ${
            item.price * item.quantity
          }`
        );
      });
  
      console.log(
        "Total =",
        this.calculateTotal()
      );
    }
  }
  
  
  // ============================
  // TEST
  // ============================
  
  
  // Create products using Builder
  const laptop =
    new ProductBuilder()
      .setName("Laptop")
      .setPrice(1000)
      .setQuantity(1)
      .build();
  
  const mouse =
    new ProductBuilder()
      .setName("Mouse")
      .setPrice(50)
      .setQuantity(2)
      .build();
  
  
  // Strategy Pattern
  const discount =
    new PercentageDiscount(10);
  
  
  // Create cart
  const cart =
    new ShoppingCart(discount);
  
  
  // Add items
  cart.addItem(laptop);
  
  cart.addItem(mouse);
  
  
  // View cart
  cart.viewCart();
  
  
  // Remove item
  cart.removeItem("Mouse");
  
  
  // View again
  cart.viewCart();