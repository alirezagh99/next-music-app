"use client";

import Image from "next/image";
import { GradientLayout } from "./GradientLayout";
import { useMe } from "@/lib/hooks";

interface ArtistsProp {
  name: string;
  id: number;
  createdAt: Date;
  updatedAt: Date;
}
[];

export const SitePage = ({ artists }: { artists: ArtistsProp[] }) => {
  const url =
    "https://tinted-gym-f99.notion.site/image/https%3A%2F%2Fdl.dropboxusercontent.com%2Fs%2Fbgiv0ssz3xpotz9%2Fpeep.png%3Fdl%3D0?table=block&id=33f9771b-0e6f-4a72-832c-69ed2d41f290&spaceId=511cd811-5561-4a61-b550-c4086b4afafb&width=2000&userId=&cache=v2&imgBuildSrc=requestProxiedImageUrl";

  const { user } = useMe();

  console.log("user user:", user);
  return (
    <div className="font-sans h-full">
      <main className="w-full h-full">
        <GradientLayout
          color="gray"
          subtitle="profile"
          title={`${user?.firstName} ${user?.lastName}`}
          description={`${user?.playlistsCount} public playlists`}
          roundImage={true}
          image={url}
        >
          <div className="text-white px-10">
            <div className="mb-10">
              <p className="text-2xl font-bold">Top Artists This Month</p>
              <p className="text-md">Only Visible to You</p>
            </div>
            <div className="flex items-center">
              {artists.map((artist, index) => {
                return (
                  <div className="px-2.5 w-1/5" key={index}>
                    <div className="bg-gray-900 rounded-sm p-3.5 w-full">
                      <Image
                        className="object-contain rounded-full size-25"
                        src={url}
                        alt={artist.name}
                        width={100}
                        height={100}
                      />
                      <div className="mt-2.5">
                        <p className="text-lg">{artist.name}</p>
                        <p className="text-xs">Artist</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </GradientLayout>
      </main>
    </div>
  );
};
