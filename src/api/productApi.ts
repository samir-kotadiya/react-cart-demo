const KEY = "products";

export const getProducts = () => {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
};

export const getProductsPaginated = ({limit = 3}) => {
  const products = getProducts();
  return {
    products: products.slice(0, limit),
    total: products.length,
    limit,
  };
};

export const addProduct = (product: any) => {
  const products = getProducts();
  product.id = Date.now().toString();

  products.push(product);
  localStorage.setItem(KEY, JSON.stringify(products));
};

export const getProductById = (id: string) => {
  return getProducts().find((p: any) => p.id == id);
};

export const updateProduct = (id: string, updated: any) => {
  const products = getProducts().map((p: any) =>
    p.id == id ? { ...p, ...updated } : p
  );

  localStorage.setItem(KEY, JSON.stringify(products));
};

export const deleteProduct = (id: string) => {
  const products = getProducts();

  const updated = products.filter((p: any) => p.id !== id);

  localStorage.setItem("products", JSON.stringify(updated));
};