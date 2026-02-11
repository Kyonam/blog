
import { createClient } from '../supabase/client'

export type Post = {
    id: string
    title: string
    content: string
    excerpt: string
    image_url: string | null
    category: string
    published: boolean
    user_id: string
    created_at: string
    updated_at: string
    profiles?: {
        full_name: string | null
        avatar_url: string | null
    }
}

export const DATA_PER_PAGE = 10

export async function getPosts({ page = 1, category }: { page?: number, category?: string }) {
    const supabase = createClient()
    const from = (page - 1) * DATA_PER_PAGE
    const to = from + DATA_PER_PAGE - 1

    let query = supabase
        .from('posts')
        .select(`
      *,
      profiles (
        full_name,
        avatar_url
      )
    `, { count: 'exact' })
        .eq('published', true)
        .order('created_at', { ascending: false })
        .range(from, to)

    if (category) {
        query = query.eq('category', category)
    }

    const { data, count, error } = await query

    if (error) {
        throw error
    }

    return { data, count }
}

export async function getPostById(id: string) {
    const supabase = createClient()

    const { data, error } = await supabase
        .from('posts')
        .select(`
      *,
      profiles (
        full_name,
        avatar_url
      )
    `)
        .eq('id', id)
        .single()

    if (error) {
        throw error
    }

    return data
}
