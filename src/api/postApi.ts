import { Post } from "../domain/entities/Post";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const fetchPostsApi = async (): Promise<Post[]> => {
  try {
    const response = await fetch(`${BASE_URL}/posts`);
    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }
    return response.json();
  } catch (error) {
    throw new Error("Network error, please try again later.");
  }
};
