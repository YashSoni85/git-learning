function subtotal(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function discount(amount, percent) {
  return amount * (percent / 100);
}

module.exports = { subtotal, discount };
