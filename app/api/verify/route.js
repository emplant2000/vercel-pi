import { NextResponse } from "next/server";
import { pi } from "../../../lib/pi";

export async function POST(req) {
  try {
    const body = await req.json();
    const { credential } = body;

    const user = await pi.verifyAuthToken(credential);

    return NextResponse.json({
      ok: true,
      user,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message },
      { status: 400 }
    );
  }
}