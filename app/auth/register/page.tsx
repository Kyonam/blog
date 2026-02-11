
"use client"

import Link from "next/link"
import { RegisterForm } from "@/components/auth/RegisterForm"
import { ArrowLeft } from "lucide-react"

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans">
            <header className="fixed top-0 left-0 p-6 z-10 w-full flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all">
                        <div className="w-4 h-4 bg-white/20 rounded-sm transform rotate-45"></div>
                    </div>
                    <span className="font-bold text-xl tracking-tight group-hover:text-gray-200 transition-colors">DevLog</span>
                </Link>
            </header>

            <main className="flex-1 flex items-center justify-center p-6 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

                <div className="w-full max-w-md relative z-10">
                    <Link
                        href="/auth/login"
                        className="inline-flex items-center text-sm text-gray-400 hover:text-white mb-6 transition-colors group"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                        로그인으로 돌아가기
                    </Link>

                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            계정 생성하기
                        </h1>
                        <p className="text-gray-400 text-sm">
                            아래 정보를 입력하여 회원가입을 진행해주세요
                        </p>
                    </div>

                    <div className="bg-[#0f1117] border border-gray-900 rounded-xl p-6 md:p-8 shadow-2xl backdrop-blur-xl">
                        <RegisterForm />
                    </div>
                </div>
            </main>

            <footer className="py-6 text-center text-sm text-gray-500 flex justify-center gap-6">
                <Link href="/privacy" className="hover:text-gray-400 transition-colors">개인정보처리방침</Link>
                <Link href="/terms" className="hover:text-gray-400 transition-colors">이용약관</Link>
            </footer>
        </div>
    )
}
