import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalBlob } from "../backend";
import type { MapCode } from "../backend.d";
import { useActor } from "./useActor";

export function useGetMapCodes() {
  const { actor, isFetching } = useActor();
  return useQuery<MapCode[]>({
    queryKey: ["mapCodes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAll();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateMapCode() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      mapCode,
      description,
      websiteUrl,
      imageBytes,
      onProgress,
    }: {
      title: string;
      mapCode: string;
      description: string;
      websiteUrl?: string | null;
      imageBytes?: Uint8Array<ArrayBuffer>;
      onProgress?: (pct: number) => void;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      let image: ExternalBlob | null = null;
      if (imageBytes) {
        image = ExternalBlob.fromBytes(imageBytes);
        if (onProgress) {
          image = image.withUploadProgress(onProgress);
        }
      }
      return actor.create(
        title,
        mapCode,
        description || null,
        image,
        websiteUrl ?? null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mapCodes"] });
    },
  });
}

export function useDeleteMapCode() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.delete_(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mapCodes"] });
    },
  });
}
