
"use client"

import { PostList } from "@/components/posts/PostList"
import { useAuth } from "@/lib/hooks/useAuth"

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white font-sans">
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 animate-gradient-x">
              DevLog
            </h1>
            <p className="text-lg md:text-xl text-neutral-400 max-w-2xl leading-relaxed">
              개발자의 여정을 기록하는 공간입니다.<br className="hidden md:block" />
              기술적인 인사이트와 경험을 공유합니다.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search can go here later */}
          </div>
        </div>

        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">
              최신 글
            </h2>
            {user && (
              <a href="/write" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
                글 작성하기 →
              </a>
            )}
          </div>

          <PostList />
        </section>

      </main>

      <footer className="border-t border-neutral-900 bg-neutral-950 py-12">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-neutral-500">
          <span>&copy; {new Date().getFullYear()} DevLog. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-300 transition-colors">Twitter</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">GitHub</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">RSS</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
