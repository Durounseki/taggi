import {
  useQuery,
  useMutation,
  useQueryClient,
  queryOptions,
} from "@tanstack/react-query";

const getPets = async () => {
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
  queryFn: getPets,
};

export const usePets = () => {
  return useQuery(petsQueryOptions);
};

const getPet = async (petId) => {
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
  queryFn: () => getPet(petId),
});

export const usePet = (petId) => {
  return useQuery(petQueryOptions(petId));
};
