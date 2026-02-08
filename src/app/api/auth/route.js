export async function POST(request) {
  try {
    const { encryptkey } = await request.json();
    console.log(encryptkey);
    if (!encryptkey) {
      return new Response(
        JSON.stringify({
          ok: false,
          message: "Please provide with the encrpytion key",
        }),
        {
          status: 401,
        },
      );
    }

    const isValidKey = encryptkey === process.env.ENCRYPTIONKEY;
    if (isValidKey) {
      return new Response(
        JSON.stringify({
          ok: true,
          message: "Welcome tushar",
        }),
        {
          status: 200,
        },
      );
    }

    return new Response(
      JSON.stringify({
        ok: false,
        message: "Invalid encryption key",
      }),
      { status: 403 },
    );
  } catch {
    return new Response(
      JSON.stringify({
        message: "Server error",
        ok: false,
      }),
      {
        status: 500,
      },
    );
  }
}
