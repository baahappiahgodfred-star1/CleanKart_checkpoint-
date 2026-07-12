// ===========================
// BAD VERSION (Before Refactor)
// ===========================

// Global cart
let c = [];


// Add item
function a(n, q, p) {

  c.push({
    n: n,
    q: q,
    p: p
  });
}


// View cart
function v() {

  let t = 0;

  console.log("Cart:");

  for (let i = 0; i < c.length; i++) {

    let item = c[i];

    let total =
      item.q * item.p;

    t += total;

    console.log(
      item.n +
      " x" +
      item.q +
      " = " +
      total
    );
  }

  console.log("Total =", t);
}


// Remove item
function r(name) {

  c = c.filter(
    item => item.n !== name
  );
}


// Test
a("Laptop", 1, 1000);

a("Mouse", 2, 50);

v();

r("Mouse");

v();