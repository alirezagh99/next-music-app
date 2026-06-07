"use client";

import useSWR from "swr";
import { fetcher } from "./fetcher";

export const useMe = () => {
  const { data, error, isLoading } = useSWR("/me", fetcher);

  return {
    user: data,
    isLoading: isLoading,
    isError: error,
  };
};

export const usePlaylist = () => {
  const { data, error, isLoading } = useSWR("/playlist", fetcher);

  return {
    playlists: (data as any) || [],
    isLoading: isLoading,
    isError: error,
  };
};
