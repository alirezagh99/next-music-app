import { colorStops, GradientLayout } from "@/components/GradientLayout";
import { SongsTable } from "@/components/SongsTable";
import { verifyToken } from "@/lib/jwt";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

const getBGColor = (id: any) => {
  const colors = Object.keys(colorStops);
  return colors[+id - 1] || colors[Math.floor(Math.random() * colors.length)];
};

export default async function PlaylistId({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("auth-token")?.value;

  const payload = token ? await verifyToken(token) : null;

  const [playlist] = await prisma.playlist.findMany({
    where: {
      id: +id,
      userId: payload?.userId,
    },
    include: {
      songs: {
        include: {
          artist: {
            select: {
              name: true,
              id: true,
            },
          },
        },
      },
    },
  });
  const color = getBGColor(id);

  return (
    <GradientLayout
      color={color}
      title={playlist.name}
      subtitle={"playlist"}
      description={`${playlist.songs.length} songs`}
      roundImage={false}
      image={`https://picsum.photos/400?random=${playlist.id}`}
    >
      <SongsTable songs={playlist.songs} />
    </GradientLayout>
  );
}
