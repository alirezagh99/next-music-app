import { PlayerBar } from "./PlayerBar";
import { Sidebar } from "./Sidebar";

export const PlayerLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-screen h-screen">
      <div className="absolute top-0 w-62.5 left-0">
        <Sidebar />
      </div>

      <div className="ml-62.5 mb-25">
        <div className="h-[calc(100vh-100px)]">{children}</div>
      </div>

      <div className="absolute left-0 bottom-0">
        <PlayerBar />
      </div>
    </div>
  );
};
