export const addToCart = (medicine) => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find((item) => item.id === medicine.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      qty: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
};

export const getCart = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};

export const clearCart = () => {
  localStorage.removeItem("cart");
};
