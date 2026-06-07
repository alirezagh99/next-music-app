"use client";
import { useStoreState } from "easy-peasy";
import { Player } from "./player";

export const PlayerBar = () => {
  const songs = useStoreState((state: any) => state.activeSongs);
  const activeSong = useStoreState((state: any) => state.activeSong);

  return (
    <div className="h-25 w-screen bg-gray-900 p-2.5">
      <div className="flex items-center">
        {activeSong ? (
          <div className="p-5 text-white w-[30%]">
            <p className="text-lg">{activeSong.name}</p>
            <p className="text-sm">{activeSong.artist.name}</p>
          </div>
        ) : null}

        <div className="w-[40%]">
          {activeSong ? <Player songs={songs} activeSong={activeSong} /> : null}
        </div>
      </div>
    </div>
  );
};
