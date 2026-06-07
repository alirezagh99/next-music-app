import { prisma } from "@/lib/prisma";
import { SitePage } from "@/components/SitePage";

export default async function Home() {
  const artists = await prisma.artist.findMany({});

  return <SitePage artists={artists} />;
}
