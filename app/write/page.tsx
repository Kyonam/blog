
"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/hooks/useAuth"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, ArrowLeft, Eye, PenTool } from "lucide-react"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { toast } from "sonner"

export default function WritePage() {
    const { user, loading: authLoading } = useAuth()
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [previewMode, setPreviewMode] = useState(false)

    const [formData, setFormData] = useState({
        title: "",
        excerpt: "",
        content: "",
        category: "Tech",
        image_url: "",
    })

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/auth/login')
        }
    }, [user, authLoading, router])

    if (authLoading) {
        return <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-white">Loading...</div>
    }

    if (!user) {
        return null
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        // Validation check before loading state
        if (!formData.title.trim()) {
            toast.error("제목을 입력해주세요.")
            return
        }
        if (!formData.content.trim()) {
            toast.error("내용을 입력해주세요.")
            return
        }

        setLoading(true)

        try {
            const supabase = createClient()

            // Ensure profile exists before creating post
            const { data: profile } = await supabase
                .from('profiles')
                .select('id')
                .eq('id', user.id)
                .single()

            if (!profile) {
                // If profile doesn't exist, create it
                const { error: profileError } = await supabase
                    .from('profiles')
                    .insert({
                        id: user.id,
                        email: user.email,
                        full_name: user.user_metadata?.full_name || user.email?.split('@')[0],
                        avatar_url: user.user_metadata?.avatar_url
                    })

                if (profileError) {
                    console.error("Failed to create profile:", profileError)
                    // Continue and let the post insertion fail if it must
                }
            }

            const { error: insertError } = await supabase.from('posts').insert({
                title: formData.title,
                excerpt: formData.excerpt || formData.content.substring(0, 100),
                content: formData.content,
                category: formData.category,
                image_url: formData.image_url || null,
                published: true,
                user_id: user.id
            })

            if (insertError) throw insertError

            toast.success("글이 성공적으로 발행되었습니다!")
            router.push('/')
            router.refresh()
        } catch (err: any) {
            console.error(err)
            toast.error(err.message || "글 발행 중 오류가 발생했습니다.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white font-sans py-12">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                        새 글 작성하기
                    </h1>
                    <Link href="/">
                        <Button variant="ghost" className="text-gray-400 hover:text-white">
                            <ArrowLeft className="mr-2 h-4 w-4" /> 취소
                        </Button>
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="bg-[#0f1117] rounded-xl border border-gray-800 shadow-2xl overflow-hidden relative">

                    <div className="p-6 md:p-8 space-y-6 pb-24">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">카테고리</label>
                                <select
                                    className="w-full h-11 px-3 py-2 bg-[#1a1b26] border border-gray-800 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option value="Tech">Tech</option>
                                    <option value="Life">Life</option>
                                    <option value="Review">Review</option>
                                    <option value="Tutorial">Tutorial</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">대표 이미지 URL (선택)</label>
                                <Input
                                    placeholder="https://example.com/image.jpg"
                                    value={formData.image_url}
                                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                    className="bg-[#1a1b26] border-gray-800 text-white placeholder:text-gray-500 focus-visible:ring-indigo-500 h-11"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">제목</label>
                            <Input
                                placeholder="제목을 입력하세요"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="bg-transparent border-none text-3xl font-bold placeholder:text-gray-600 focus-visible:ring-0 px-0 h-auto py-2"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">요약 (선택)</label>
                            <Input
                                placeholder="부제목이나 요약을 입력하세요 (선택)"
                                value={formData.excerpt}
                                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                className="bg-transparent border-none text-xl text-gray-400 placeholder:text-gray-600 focus-visible:ring-0 px-0 h-auto py-1"
                            />
                        </div>

                        <div className="border-t border-gray-800 pt-6">
                            <div className="flex items-center justify-between mb-4">
                                <label className="text-sm font-medium text-gray-300">내용 (Markdown 지원)</label>
                                <div className="flex bg-[#1a1b26] p-1 rounded-lg border border-gray-800">
                                    <button
                                        type="button"
                                        onClick={() => setPreviewMode(false)}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-2 ${!previewMode ? "bg-indigo-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
                                    >
                                        <PenTool className="w-3 h-3" /> 작성하기
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPreviewMode(true)}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-2 ${previewMode ? "bg-indigo-600 text-white shadow-lg" : "text-gray-400 hover:text-white"}`}
                                    >
                                        <Eye className="w-3 h-3" /> 미리보기
                                    </button>
                                </div>
                            </div>

                            <div className="min-h-[500px] border border-gray-800 rounded-lg bg-[#0A0A0A]/50 overflow-hidden relative">
                                {!previewMode ? (
                                    <textarea
                                        className="w-full h-full min-h-[500px] p-6 bg-transparent text-gray-300 font-mono text-sm leading-relaxed resize-y focus:outline-none placeholder:text-gray-700"
                                        placeholder="# 제목\n\n내용을 작성하세요..."
                                        value={formData.content}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    />
                                ) : (
                                    <div className="p-6 prose prose-invert prose-lg max-w-none prose-headings:text-indigo-50 prose-a:text-indigo-400 prose-img:rounded-xl">
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                            {formData.content || "*내용이 없습니다.*"}
                                        </ReactMarkdown>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#1a1b26] px-6 py-4 flex justify-end gap-3 border-t border-gray-800 absolute bottom-0 left-0 w-full z-10">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => router.back()}
                            className="border-gray-700 bg-transparent hover:bg-white/5 text-gray-300"
                        >
                            임시저장
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[120px] shadow-lg shadow-indigo-500/20"
                        >
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {loading ? "작성 중..." : "발행하기"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
