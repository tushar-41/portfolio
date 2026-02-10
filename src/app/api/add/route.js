import prisma from "@/lib/prismaClient";

export async function POST(request) {
  const body = await request.json();
  const { title, description, content } = body;
  const wordLength = content.trim().split(/\s+/).length;
  if (!title || !description || !content)
    return new Response(
      JSON.stringify({
        ok: false,
        message: "Data is not provided",
      }),
      {
        status: 400,
      },
    );
  try {
    const data = await prisma.blog.create({
      data: {
        title: title,
        description: description,
        content: content,
        maxLength: wordLength,
      },
    });

    return new Response(
      JSON.stringify({
        ok: true,
        message: "Blog is created",
      }),
      {
        status: 201,
      },
    );
  } catch (error) {
    console.log(error);
    return new Response(
      JSON.stringify({
        ok: false,
        message: error.message,
        error: "From the prisma",
      }),
      {
        status: 400,
      },
    );
  }
}
