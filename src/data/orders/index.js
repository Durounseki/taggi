import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCart } from "../../context/Cart/CartProvider";

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  const { clearCart } = useCart();

  return useMutation({
    mutationFn: async ({
      items,
      total,
      paymentMethod,
      guestEmail,
      shippingDetails,
    }) => {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          total,
          paymentMethod,
          guestEmail,
          shippingDetails,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Error al procesar la orden");
      }
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      clearCart();
    },
  });
};
