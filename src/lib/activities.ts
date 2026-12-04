import { cookies } from "next/headers";

const FASTAPI_URL = process.env.FASTAPI_URL!;

export type Activity = {
  id: string;
  category: string;
  action: string;
  description: string;
  document_id: string | null;
  created_at: string;
};

export type ActivitiesResponse = {
  total: number;
  skip: number;
  limit: number;
  activities: Activity[];
};

export async function getActivities(
  skip = 0,
  limit = 10
): Promise<ActivitiesResponse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  const params = new URLSearchParams({
    skip: String(skip),
    limit: String(limit),
  });

  const response = await fetch(
    `${FASTAPI_URL}/activities?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch activities");
  }

  return response.json();
}