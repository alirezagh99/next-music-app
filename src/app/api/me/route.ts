import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const user = await requireUser(request);
    const playlistsCount = await prisma.playlist.count({
      where: {
        userId: user.id,
      },
    });
    return NextResponse.json({ ...user, playlistsCount });
  } catch (e) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
}
