
"use client"

import * as React from "react"
import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/hooks/useAuth"

export function RegisterForm() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const { signUp, loading, error: authError } = useAuth()
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (!name || !email || !password || !confirmPassword) {
            setError("모든 필드를 입력해주세요")
            return
        }

        if (password !== confirmPassword) {
            setError("비밀번호가 일치하지 않습니다")
            return
        }

        if (password.length < 6) {
            setError("비밀번호는 최소 6자 이상이어야 합니다")
            return
        }

        try {
            await signUp(email, password, name)
        } catch (err) {
            // Error is handled in useAuth
        }
    }

    return (
        <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="p-3 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-md">
                        {error}
                    </div>
                )}
                {authError && (
                    <div className="p-3 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-md">
                        {authError}
                    </div>
                )}

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-200" htmlFor="name">
                        이름
                    </label>
                    <Input
                        id="name"
                        type="text"
                        placeholder="홍길동"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-[#1a1b26] border-gray-800 text-white placeholder:text-gray-500 focus-visible:ring-indigo-500"
                        disabled={loading}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-200" htmlFor="email">
                        이메일 주소
                    </label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-[#1a1b26] border-gray-800 text-white placeholder:text-gray-500 focus-visible:ring-indigo-500"
                        disabled={loading}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-200" htmlFor="password">
                        비밀번호
                    </label>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="bg-[#1a1b26] border-gray-800 text-white placeholder:text-gray-500 focus-visible:ring-indigo-500 pr-10"
                            disabled={loading}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-200" htmlFor="confirmPassword">
                        비밀번호 확인
                    </label>
                    <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="bg-[#1a1b26] border-gray-800 text-white placeholder:text-gray-500 focus-visible:ring-indigo-500"
                        disabled={loading}
                    />
                </div>

                <Button
                    type="submit"
                    className="w-full h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 transition-all duration-200"
                    disabled={loading}
                >
                    {loading ? "계정 생성 중..." : "회원가입"}
                    {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
            </form>

            <div className="text-center text-sm">
                <span className="text-gray-400">이미 계정이 있으신가요? </span>
                <Link
                    href="/auth/login"
                    className="text-indigo-400 hover:text-indigo-300 font-medium hover:underline underline-offset-4"
                >
                    로그인
                </Link>
            </div>
        </div>
    )
}
