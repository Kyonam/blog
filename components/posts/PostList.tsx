
"use client"

import { useQuery } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { PostCard } from "@/components/posts/PostCard"
import { useState } from "react"
import { Button } from "@/components/ui/button"

const DATA_PER_PAGE = 10

type Post = {
    id: string
    title: string
    content: string
    excerpt: string
    image_url: string
    category: string
    created_at: string
    profiles: {
        full_name: string
        avatar_url: string
    }
}

const CATEGORIES = ["ALL", "Tech", "Life", "Tutorial", "Review"]

export function PostList() {
    const [page, setPage] = useState(1)
    const [category, setCategory] = useState("ALL")
    const supabase = createClient()

    const fetchPosts = async () => {
        let query = supabase
            .from('posts')
            .select(`
        *,
        profiles (
          full_name,
          avatar_url
        )
      `, { count: 'exact' })
            .eq('published', true) // Only published posts
            .order('created_at', { ascending: false })
            .range((page - 1) * DATA_PER_PAGE, page * DATA_PER_PAGE - 1)

        if (category !== "ALL") {
            query = query.eq('category', category)
        }

        const { data, count, error } = await query

        if (error) {
            console.error("Error fetching posts:", error)
            throw error
        }

        return { data, count }
    }

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['posts', page, category],
        queryFn: fetchPosts,
        staleTime: 5000,
    })

    // Skeleton Loading
    if (isLoading) {
        return (
            <div className="space-y-8 animate-pulse">
                <div className="flex gap-2">
                    {[1, 2, 3, 4].map(i => <div key={i} className="h-8 w-16 bg-neutral-800 rounded" />)}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="h-64 bg-neutral-900 rounded-lg" />
                    ))}
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="text-center py-12 text-red-500 bg-red-500/10 rounded-lg">
                <h3 className="font-bold mb-2">Error loading posts</h3>
                <p className="text-sm">{(error as any)?.message || "Unknown error occurred"}</p>
                <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>Retry</Button>
            </div>
        )
    }

    const posts = data?.data || []
    const count = data?.count || 0
    const totalPages = Math.ceil(count / DATA_PER_PAGE)

    // Handlers
    const handleCategoryChange = (cat: string) => {
        setCategory(cat)
        setPage(1) // Reset to first page
    }

    const handlePrevPage = () => setPage((p) => Math.max(1, p - 1))
    const handleNextPage = () => setPage((p) => Math.min(totalPages, p + 1))

    return (
        <div className="space-y-8">
            {/* Filters */}
            <div className="flex flex-wrap gap-2 pb-4 border-b border-neutral-800">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${category === cat
                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                                : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            {posts.length === 0 ? (
                <div className="py-20 text-center text-neutral-500 border border-dashed border-neutral-800 rounded-xl">
                    <p>게시글이 없습니다.</p>
                    <p className="text-xs mt-2">첫 번째 글을 작성해보세요!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post: any) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 pt-8">
                    <Button
                        variant="outline"
                        size="sm"
                        disabled={page === 1}
                        onClick={handlePrevPage}
                        className="border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800"
                    >
                        이전
                    </Button>
                    <span className="text-sm text-neutral-400 font-medium">
                        Page {page} of {totalPages}
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        disabled={page >= totalPages}
                        onClick={handleNextPage}
                        className="border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800"
                    >
                        다음
                    </Button>
                </div>
            )}
        </div>
    )
}
