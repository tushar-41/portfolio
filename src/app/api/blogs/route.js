import prisma from "@/lib/prismaClient";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const allBlogs = await prisma.blog.findMany();
    return new NextResponse(JSON.stringify(allBlogs), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        message: "Unable to find the blogs in the database",
      }),
      {
        status: 400,
      },
    );
  }
}
