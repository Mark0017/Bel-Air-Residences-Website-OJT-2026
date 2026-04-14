import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    if (!scriptUrl) {
      return NextResponse.json({ error: "Server misconfiguration." }, { status: 500 });
    }

    // Google Apps Script requires text/plain to avoid CORS preflight issues.
    // redirect: "follow" handles the 302 redirect that Apps Script sends back.
    await fetch(scriptUrl, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        name,
        email,
        phone,
        message,
        timestamp: new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila" }),
      }),
    });

    // We treat any completed fetch as success — Apps Script always
    // returns 200 on the redirected response if the script ran correctly.
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unexpected error." }, { status: 500 });
  }
}
