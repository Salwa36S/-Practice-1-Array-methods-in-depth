// Task 11: cartTotal (Medium)
// Calculate how much the customer pays for the products that are in stock.
//
// - Chain filter and reduce.
// - The price of one line is price * quantity.
// - Log the total.
//
// Expected result:
// 84

const cart = [
  { name: "Keyboard", price: 12, quantity: 2, inStock: true },
  { name: "Mouse", price: 5, quantity: 3, inStock: false },
  { name: "Monitor", price: 60, quantity: 1, inStock: true },
];
const totalPrice = cart.filter((p)=> p.inStock).reduce((total, p) =>  total +( p.quantity * p.price) ,0)
console.log(totalPrice)
// your code
