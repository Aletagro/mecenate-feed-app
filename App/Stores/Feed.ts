import {makeAutoObservable, runInAction} from 'mobx'
import {PostsApi} from '../Api/api'
import type {Post} from '../Types/post'

const LIMIT = 10

export class FeedStore {
  posts: Post[] = []
  nextCursor: string | null = null
  hasMore = true
  isLoading = false
  error: string | null = null

  constructor() {
    makeAutoObservable(this)
  }

  async loadFeed(initial = false) {
    if (this.isLoading) return
    this.isLoading = true
    this.error = null
    try {
      const response = await PostsApi.getFeed({
        limit: LIMIT,
        cursor: initial ? undefined : this.nextCursor || undefined
      })
      runInAction(() => {
        if (initial) {
          this.posts = response.data.posts
        } else {
          this.posts = [...this.posts, ...response.data.posts]
        }
        this.nextCursor = response.data.nextCursor || null
        this.hasMore = response.data.hasMore
      })
    } catch (err) {
      runInAction(() => {
        this.error = 'Не удалось загрузить публикации'
      })
    } finally {
      runInAction(() => {
        this.isLoading = false
      })
    }
  }
}

export const feedStore = new FeedStore()
