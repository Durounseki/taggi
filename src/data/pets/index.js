import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const fetchPets = async () => {
  const res = await fetch(`/api/pets`);
  if (!res.ok) {
    throw new Error("Failed to fetch user pets");
  }
  const data = await res.json();
  console.log(data.pets);
  return data.pets;
};

export const petsQueryOptions = {
  queryKey: ["currentUser", "pets"],
  queryFn: fetchPets,
};

export const usePets = () => {
  return useQuery(petsQueryOptions);
};

const fetchPet = async (petId) => {
  console.log(petId);
  const res = await fetch(`/api/pets/${petId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch pet details.");
  }
  const data = await res.json();
  return data.pet;
};

export const petQueryOptions = (petId) => ({
  queryKey: ["pets", petId],
  queryFn: () => fetchPet(petId),
});

export const usePet = (petId) => {
  return useQuery(petQueryOptions(petId));
};

export const useReportLost = (petId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (isLost) => {
      const response = await fetch(`/api/pets/${petId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isLost }),
      });
      if (!response.ok) {
        throw new Error(`Failed to update status: ${response.status}`);
      }
      return response.json();
    },
    onMutate: async (newIsLostState) => {
      await queryClient.cancelQueries({ queryKey: ["pets", petId] });
      const previousPet = queryClient.getQueryData(["pets", petId]);
      queryClient.setQueryData(["pets", petId], (old) => {
        if (!old) return old;
        return {
          ...old,
          isLost: newIsLostState,
        };
      });
      return { previousPet };
    },
    onError: (err, newIsLostState, context) => {
      if (context?.previousPet) {
        queryClient.setQueryData(["pets", petId], context.previousPet);
      }
      console.error("Rollback ejecutado:", err);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["pets", petId] });
      queryClient.invalidateQueries({ queryKey: ["currentUser", "pets"] });
    },
  });
};

export const useUpdatePet = (petId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updatedFields) => {
      const response = await fetch(`/api/pets/${petId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedFields),
      });
      if (!response.ok) {
        throw new Error(`Failed to update pet: ${response.status}`);
      }
      return response.json();
    },
    onMutate: async (newFields) => {
      await queryClient.cancelQueries({ queryKey: ["pets", petId] });
      const previousPet = queryClient.getQueryData(["pets", petId]);

      queryClient.setQueryData(["pets", petId], (old) => {
        if (!old) return old;
        return {
          ...old,
          ...newFields,
        };
      });
      return { previousPet };
    },

    onError: (err, newFields, context) => {
      if (context?.previousPet) {
        queryClient.setQueryData(["pets", petId], context.previousPet);
      }
      console.error("Rollback de edición ejecutado:", err);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["pets", petId] });
      queryClient.invalidateQueries({ queryKey: ["currentUser", "pets"] });
    },
  });
};

export const useCreatePet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (petInfo) => {
      const response = await fetch(`/api/pets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(petInfo),
      });
      if (!response.ok) {
        throw new Error(`Failed to create pet: ${response.status}`);
      }
      const data = await response.json();
      return data;
    },
    onMutate: async (newPet) => {
      await queryClient.cancelQueries({ queryKey: ["currentUser", "pets"] });
      const previousPets = queryClient.getQueryData(["currentUSer", "pets"]);

      queryClient.setQueryData(["currentUser", "pets"], (old) => {
        if (!old) return old;
        return {
          ...old,
          ...newPet,
        };
      });
      return { previousPets };
    },
    onError: (err, newPet, context) => {
      if (context?.previousPets) {
        queryClient.setQueryData(["currentUser", "pets"], context.previousPets);
      }
      console.error("Rollback de creación de mascota ejecutado:", err);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser", "pets"] });
    },
  });
};
