
"use client"

import Link from "next/link"
import Image from "next/image"
import { Post } from "@/lib/services/posts"

export function PostCard({ post }: { post: Post }) {
    // Use a default image if none provided
    const imageUrl = post.image_url || `https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60` // Tech aesthetic default

    // Assuming Post type has profiles joined as an object or we adjust type
    const authorName = post.profiles?.full_name || "Anonymous"
    const authorAvatar = post.profiles?.avatar_url || "https://github.com/shadcn.png"

    return (
        <div className="group flex flex-col space-y-3">
            <Link href={`/posts/${post.id}`} className="block overflow-hidden rounded-md border border-neutral-800 bg-neutral-900 transition-colors hover:bg-neutral-800/50">
                <div className="aspect-video relative overflow-hidden bg-neutral-900">
                    {/* In a real app, use next/image with proper loader/domain config */}
                    {/* For now use simple img tag or configured Next Image */}
                    <img
                        src={imageUrl}
                        alt={post.title}
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
                <div className="p-4 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                        <span className="bg-neutral-800 px-2 py-0.5 rounded-full text-neutral-300 capitalize">{post.category || "General"}</span>
                        <span>•</span>
                        <time dateTime={post.created_at}>{new Date(post.created_at).toLocaleDateString()}</time>
                    </div>
                    <h3 className="text-xl font-bold text-neutral-100 group-hover:text-indigo-400 transition-colors line-clamp-2">
                        {post.title}
                    </h3>
                    <p className="text-sm text-neutral-400 line-clamp-2">
                        {post.excerpt || post.content.substring(0, 100)}...
                    </p>

                    <div className="flex items-center gap-2 pt-2">
                        <div className="w-6 h-6 rounded-full bg-neutral-700 overflow-hidden">
                            <img src={authorAvatar} alt={authorName} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-xs text-neutral-300 font-medium">{authorName}</span>
                    </div>
                </div>
            </Link>
        </div>
    )
}
