"use client";

import Image from "next/image";
import Link from "next/link";
import { Separator } from "@chakra-ui/react";
import {
  MdHome,
  MdSearch,
  MdLibraryMusic,
  MdPlaylistAdd,
  MdFavorite,
} from "react-icons/md";
import { usePlaylist } from "@/lib/hooks";

const navMenu = [
  {
    name: "Home",
    icon: <MdHome />,
    route: "/",
  },
  {
    name: "Search",
    icon: <MdSearch />,
    route: "/search",
  },
  {
    name: "Your Library",
    icon: <MdLibraryMusic />,
    route: "/library",
  },
];
const musicMenu = [
  {
    name: "Create Playlist",
    icon: <MdPlaylistAdd />,
    route: "/",
  },
  {
    name: "Favorites",
    icon: <MdFavorite />,
    route: "/favorites",
  },
];

// const playlists = new Array(30).fill(1).map((_, i) => `Playlist ${i + 1}`);

export const Sidebar = () => {
  const { playlists, isLoading } = usePlaylist();

  return (
    <div className="w-full h-[calc(100vh-100px)] bg-black px-1.25! text-gray-600">
      <div className="py-5! h-full">
        <div className="w-30 mb-5! px-5!">
          <Image src="/logo.svg" height={60} width={120} alt="Trax" />
        </div>
        <div className="mb-5! mt-5!">
          <ul>
            {navMenu.map((item) => {
              return (
                <li className="px-5!" key={item.name}>
                  <Link
                    className="text-gray-400! flex items-center gap-1"
                    href={item.route}
                    passHref
                  >
                    <div className="me-2! text-white">{item.icon}</div>
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-5!">
          <ul>
            {musicMenu.map((item) => {
              return (
                <li key={item.name} className="px-5!">
                  <Link
                    className="text-gray-400! flex items-center gap-1"
                    href={item.route}
                    passHref
                  >
                    <div className="me-2! text-white">{item.icon}</div>
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <Separator />
        <div className="py-5! overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-700 hover:scrollbar-thumb-gray-500 scrollbar-track-black h-[66%] ">
          <ul>
            {isLoading ? (
              <div>Loading...</div>
            ) : (
              playlists.playlists.map((playlist: any) => {
                return (
                  <li key={playlist.id} className="px-5!">
                    <Link href={`/playlist/${playlist.id}`}>
                      {playlist.name}
                    </Link>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};
