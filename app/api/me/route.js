import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://api.minepi.com/v2/me", {
      headers: {
        Authorization: `Key ${process.env.PIAPIKEY}`,
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        { valid: false, status: res.status },
        { status: 400 }
      );
    }

    const data = await res.json();

    return NextResponse.json({
      valid: true,
      account: data,
    });
  } catch (err) {
    return NextResponse.json(
      { valid: false, error: err.message },
      { status: 500 }
    );
  }
}