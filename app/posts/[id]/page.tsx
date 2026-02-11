
"use client"

import Link from "next/link"
import { ArrowLeft, Calendar, Share2, Link as LinkIcon, Trash2 } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Toaster, toast } from "sonner"
import { useQuery } from "@tanstack/react-query"
import { createClient } from "@/lib/supabase/client"
import { useAuth } from "@/lib/hooks/useAuth"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function PostDetailPage() {
    const params = useParams()
    const id = params.id as string
    const router = useRouter()
    const supabase = createClient()
    const { user } = useAuth()
    const [isShareOpen, setIsShareOpen] = useState(false)

    const handleDelete = async () => {
        if (!window.confirm("정말로 이 게시글을 삭제하시겠습니까?\n삭제된 글은 복구할 수 없습니다.")) return

        try {
            const { error } = await supabase.from('posts').delete().eq('id', id)
            if (error) throw error

            toast.success("게시글이 삭제되었습니다.")
            router.push('/')
            router.refresh()
        } catch (err: any) {
            toast.error("삭제 실패: " + err.message)
        }
    }

    const { data: post, isLoading, isError, error } = useQuery({
        queryKey: ['post', id],
        queryFn: async () => {
            // Add check for ID validity
            if (!id) return null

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

            if (error) throw error
            return data
        },
        enabled: !!id,
    })

    const copyToClipboard = () => {
        navigator.clipboard.writeText(window.location.href)
        toast.success("링크가 복사되었습니다.")
        setIsShareOpen(false)
    }

    // Loading State
    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] text-white font-sans">
                <div className="w-full h-[60vh] bg-neutral-900 animate-pulse relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent"></div>
                </div>
                <div className="max-w-4xl mx-auto px-6 -mt-32 relative z-10">
                    <div className="space-y-6">
                        <div className="h-8 w-32 bg-neutral-800 rounded"></div>
                        <div className="h-16 w-3/4 bg-neutral-800 rounded"></div>
                        <div className="h-12 w-48 bg-neutral-800 rounded"></div>
                        <div className="space-y-4 pt-12">
                            <div className="h-4 w-full bg-neutral-900 rounded"></div>
                            <div className="h-4 w-full bg-neutral-900 rounded"></div>
                            <div className="h-4 w-2/3 bg-neutral-900 rounded"></div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // Error State
    if (isError || !post) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] text-white font-sans flex items-center justify-center p-4">
                <div className="text-center space-y-4 max-w-md w-full bg-[#0f1117] p-8 rounded-xl border border-gray-800">
                    <h2 className="text-2xl font-bold text-red-400">게시글을 찾을 수 없습니다</h2>
                    <p className="text-neutral-400 pb-4">
                        {(error as any)?.message || "존재하지 않는 게시글이거나 삭제되었습니다."}
                    </p>
                    <Link href="/">
                        <Button className="w-full bg-neutral-800 hover:bg-neutral-700">블로그 홈으로</Button>
                    </Link>
                </div>
            </div>
        )
    }

    const authorName = post.profiles?.full_name || "Anonymous"
    const authorAvatar = post.profiles?.avatar_url || "https://github.com/shadcn.png"
    const publishDate = new Date(post.created_at).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })

    // Check ownership
    const isAuthor = user && user.id === post.user_id

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white font-sans pb-20">
            <Toaster position="top-center" theme="dark" />

            {/* 1. Thumbnail / Hero Section */}
            <header className="relative w-full h-[50vh] md:h-[60vh] bg-neutral-900 overflow-hidden">
                {post.image_url ? (
                    <img
                        src={post.image_url}
                        alt={post.title}
                        className="w-full h-full object-cover opacity-80"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-black/50" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent"></div>

                {/* Navigation */}
                <div className="absolute top-6 left-4 md:left-8 z-30">
                    <Link href="/" className="group inline-flex items-center text-white/70 hover:text-white transition-all bg-black/30 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium border border-white/10 hover:bg-black/50 hover:border-white/20">
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                        목록으로 돌아가기
                    </Link>
                </div>

                {/* Share Button */}
                <div className="absolute top-6 right-4 md:right-8 z-30">
                    <div className="relative">
                        <button
                            onClick={() => setIsShareOpen(!isShareOpen)}
                            className="p-2 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white/70 hover:text-white hover:bg-black/50 transition-all"
                        >
                            <Share2 className="w-5 h-5" />
                        </button>

                        {isShareOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-[#1a1b26] border border-gray-800 rounded-lg shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                <button onClick={copyToClipboard} className="w-full px-4 py-3 text-left text-sm text-gray-300 hover:bg-white/5 flex items-center gap-3 transition-colors">
                                    <LinkIcon className="w-4 h-4" /> 링크 복사
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Title Area */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20 container mx-auto max-w-4xl">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-indigo-500 text-white text-xs font-bold tracking-wide uppercase shadow-lg shadow-indigo-500/20">
                            {post.category || "General"}
                        </span>
                        <span className="text-gray-400 text-sm flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> {publishDate}
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg break-keep">
                        {post.title}
                    </h1>

                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white/20 shadow-xl">
                            <img src={authorAvatar} alt={authorName} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <p className="text-white font-medium text-lg shadow-black/50">{authorName}</p>
                            <p className="text-gray-400 text-sm">Editor / Writer</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* 2. Main Content */}
            <main className="container mx-auto px-4 py-12 md:py-20 max-w-3xl">
                {post.excerpt && (
                    <div className="bg-[#1a1b26]/50 border-l-4 border-indigo-500 p-6 md:p-8 rounded-r-lg mb-12 italic text-gray-300 text-lg leading-relaxed shadow-sm">
                        {post.excerpt}
                    </div>
                )}

                {/* Markdown Content */}
                <div className="prose prose-invert prose-lg max-w-none 
            prose-headings:text-indigo-50 prose-a:text-indigo-400 hover:prose-a:text-indigo-300 
            prose-img:rounded-xl leading-8 mb-20">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {post.content}
                    </ReactMarkdown>
                </div>

                {/* 3. Footer / Tags / Actions */}
                <div className="pt-8 border-t border-neutral-800">
                    <div className="flex flex-wrap gap-2 mb-8">
                        {['Development', 'Coding', post.category].filter(Boolean).map((tag, i) => (
                            <span key={i} className="px-4 py-1.5 rounded-full bg-[#1a1b26] border border-gray-800 text-gray-400 text-sm hover:text-white hover:border-gray-600 transition-colors cursor-pointer">
                                #{tag}
                            </span>
                        ))}
                    </div>

                    <div className="flex justify-between items-center py-8">
                        <Link href="/">
                            <Button variant="outline" className="border-gray-800 text-gray-400 hover:text-white hover:bg-[#1a1b26]">
                                <ArrowLeft className="w-4 h-4 mr-2" /> 목록으로
                            </Button>
                        </Link>

                        {/* Delete Button (Only for Author) */}
                        {isAuthor && (
                            <Button
                                variant="ghost"
                                onClick={handleDelete}
                                className="text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                            >
                                <Trash2 className="w-4 h-4 mr-2" /> 게시글 삭제
                            </Button>
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}
