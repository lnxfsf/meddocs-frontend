import { cookies } from "next/headers";

export type Document = {
  id: string;
  filename: string;
  size_bytes: number;
  total_pages: number;
  status: string;
  created_at: string;
  document_type: string | null;
  classification_confidence: number | null;
  summary: string | null;
};

type DocumentsResponse = {
  total: number;
  skip: number;
  limit: number;
  documents: Document[];
};

export async function getDocuments(): Promise<DocumentsResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    throw new Error("Not authenticated");
  }

  const response = await fetch(
    `${process.env.FASTAPI_URL}/documents?skip=0&limit=20`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch documents");
  }

  return response.json();
}