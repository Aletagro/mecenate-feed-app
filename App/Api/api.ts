import {apiClient} from './client'
import type {Post} from '../Types/post'

export const PostsApi = {
  getFeed: async (params?: {limit?: number, cursor?: string}): Promise<PostsResponse> => {
    const {data} = await apiClient.get<PostsResponse>('/posts', {params})
    return data
  }
}
