import prisma from "@/lib/prismaClient";

export async function GET(request, { params }) {
  const { id } = await params;

  if (!id)
    return Response(
      JSON.stringify({
        message: "Id not present",
      }),
      {
        status: 400,
      },
    );

  const blog = await prisma.blog.findFirst({
    where: {
      id: Number(id),
    },
  });

  if (blog) {
    return Response.json({
      blog: blog,
      message: "Blog retreived",
    });
  }
}
