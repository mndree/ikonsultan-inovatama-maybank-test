import { fetchPostsApi } from "../../api/postApi";
import { Post } from "../entities/Post";

export const fetchPostsUseCase = async (): Promise<Post[]> => {
  return await fetchPostsApi();
};
