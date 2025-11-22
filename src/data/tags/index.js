import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const fetchTag = async (qrId) => {
  const res = await fetch(`/api/tags/${qrId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch tag");
  }
  const data = await res.json();
  console.log("tagInfo:", data);
  return data;
};

export const tagQueryOptions = (qrId) => ({
  queryKey: ["tags", qrId],
  queryFn: () => fetchTag(qrId),
});

export const useTag = (qrId) => {
  return useQuery(tagQueryOptions(qrId));
};
