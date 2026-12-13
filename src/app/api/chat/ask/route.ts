
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      return NextResponse.json(
        { detail: "Not authenticated" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const question = body.question?.trim();

    if (
      typeof question !== "string" ||
      question.length < 2 ||
      question.length > 2000
    ) {
      return NextResponse.json(
        { detail: "Invalid question" },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${process.env.FASTAPI_URL}/chat/ask`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question, document_id: body.document_id ?? null, conversation_id: body.conversation_id ?? null }),
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { detail: "Failed to process chat request" },
      { status: 500 }
    );
  }
}
