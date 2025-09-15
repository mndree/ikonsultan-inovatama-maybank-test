import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Post } from "../../domain/entities/Post";
import { fetchPostsUseCase } from "../../domain/usecases/fetchPosts";

interface PostState {
  posts: Post[];
  filteredPosts: Post[];
  selectedPost?: Post;
  loading: boolean;
  error: string | null;
}

const initialState: PostState = {
  posts: [],
  filteredPosts: [],
  selectedPost: undefined,
  loading: false,
  error: null,
};

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  return await fetchPostsUseCase();
});

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setSelectedPost: (state, action: PayloadAction<Post>) => {
      state.selectedPost = action.payload;
    },
    searchPosts: (state, action: PayloadAction<string>) => {
      const query = action.payload.toLowerCase();
      state.filteredPosts = state.posts.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.body.toLowerCase().includes(query)
      );
    },
    clearSearch: (state) => {
      state.filteredPosts = state.posts;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action: PayloadAction<Post[]>) => {
        state.loading = false;
        state.posts = action.payload;
        state.filteredPosts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load posts";
      });
  },
});

export const { setSelectedPost, searchPosts, clearSearch } = postSlice.actions;
export default postSlice.reducer;
