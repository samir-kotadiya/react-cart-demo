const CART_KEY = "cart";

export const getCart = (userId: number) => {
  return JSON.parse(localStorage.getItem(`${CART_KEY}-${userId}`) || "[]");
};

export const saveCart = (userId: number, cart: any[]) => {
  localStorage.setItem(`${CART_KEY}-${userId}`, JSON.stringify(cart));
};

export const addToCart = (userId: number, product: any) => {
  const cart = getCart(userId);
  const existing = cart.find((item: any) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(userId, cart);
};

export const removeFromCart = (userId: number, id: string) => {
  const cart = getCart(userId).filter((item: any) => item.id !== id);
  saveCart(userId, cart);
};