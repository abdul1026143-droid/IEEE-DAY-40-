
import type { Resource } from "./types";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

// Fetch all resources
export async function getResources(): Promise<Resource[]> {
  const response = await fetch(`${API_URL}?_limit=10`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch resources");
  }

  return response.json();
}

// Fetch one resource using its ID
export async function getResourceById(
  id: string
): Promise<Resource | null> {
  const response = await fetch(`${API_URL}/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const resource: Resource = await response.json();

  if (!resource || !resource.id) {
    return null;
  }

  return resource;
}
