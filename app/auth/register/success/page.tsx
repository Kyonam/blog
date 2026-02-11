
"use client"

import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RegisterSuccessPage() {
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
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-500/5 rounded-full blur-3xl pointer-events-none"></div>

                <div className="w-full max-w-md relative z-10">
                    <div className="bg-[#0f1117] border border-gray-900 rounded-xl p-8 shadow-2xl backdrop-blur-xl text-center">
                        <div className="flex justify-center mb-6">
                            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center ring-1 ring-green-500/20">
                                <CheckCircle className="w-8 h-8 text-green-500" />
                            </div>
                        </div>

                        <h1 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            회원가입이 완료되었습니다!
                        </h1>

                        <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                            성공적으로 계정이 생성되었습니다.<br />
                            이제 로그인하여 DevLog의 모든 기능을 이용해보세요.
                        </p>

                        <Link href="/auth/login" className="block w-full">
                            <Button
                                className="w-full h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 transition-all duration-200"
                            >
                                로그인 페이지로 이동
                            </Button>
                        </Link>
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
