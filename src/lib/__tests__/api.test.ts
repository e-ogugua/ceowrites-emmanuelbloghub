import { describe, it, expect } from 'vitest'

describe('API utilities', () => {
  describe('getAllPosts', () => {
    it('should return an array of posts', async () => {
      const { getAllPosts } = await import('@/lib/api')
      const posts = await getAllPosts()

      expect(Array.isArray(posts)).toBe(true)
      expect(posts.length).toBeGreaterThan(0)

      // Check that each post has required properties
      const firstPost = posts[0]
      expect(firstPost).toHaveProperty('slug')
      expect(firstPost).toHaveProperty('title')
      expect(firstPost).toHaveProperty('excerpt')
      expect(firstPost).toHaveProperty('date')
    })
  })

  describe('getAllCategories', () => {
    it('should return an array of categories', async () => {
      const { getAllCategories } = await import('@/lib/api')
      const categories = await getAllCategories()

      expect(Array.isArray(categories)).toBe(true)
      expect(categories.length).toBeGreaterThan(0)
    })
  })
})
