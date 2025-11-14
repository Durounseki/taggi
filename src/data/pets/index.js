import {
  useQuery,
  useMutation,
  useQueryClient,
  queryOptions,
} from "@tanstack/react-query";

const getPets = async () => {
  const res = await fetch(`/api/pets`);
  console.log(res);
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
