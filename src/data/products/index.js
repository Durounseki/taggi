import { useQuery } from "@tanstack/react-query";

const fetchProducts = async () => {
  const res = await fetch("/api/products");
  if (!res.ok) {
    throw new Error("No se pudieron cargar los productos.");
  }
  const data = await res.json();
  return data.products;
};

export const productsQueryOptions = {
  queryKey: ["products"],
  queryFn: fetchProducts,
};

export const useProducts = () => {
  return useQuery(productsQueryOptions);
};
