
"use client"

import Link from "next/link"
import { useAuth } from "@/lib/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

export function Header() {
    const { user, signOut, loading } = useAuth()
    const pathname = usePathname()

    // Hide header on auth pages if they have their own layout, 
    // but looking at usage, often consistent header is good. 
    // However, my auth pages *do* have a custom header. 
    // So I'll hide this global header on /auth/* routes.
    if (pathname?.startsWith('/auth')) {
        return null
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-4">
                <div className="mr-4 hidden md:flex">
                    <Link className="mr-6 flex items-center space-x-2" href="/">
                        <div className="h-6 w-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-md"></div>
                        <span className="hidden font-bold sm:inline-block">
                            DevLog
                        </span>
                    </Link>
                    <nav className="flex items-center gap-6 text-sm">
                        <Link className="transition-colors hover:text-foreground/80 text-foreground/60" href="/docs">문서</Link>
                        <Link className="transition-colors hover:text-foreground/80 text-foreground/60" href="/">블로그</Link>
                    </nav>
                </div>

                {/* Mobile menu button could go here */}

                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                        {/* Search or other items */}
                    </div>
                    <nav className="flex items-center gap-2">
                        {loading ? (
                            // Loading skeleton or simplified state
                            <div className="h-9 w-20 bg-muted animate-pulse rounded-md" />
                        ) : user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-muted-foreground hidden sm:inline-block">
                                    환영합니다, {user.user_metadata?.full_name || user.email}님
                                </span>
                                <Button variant="outline" size="sm" onClick={() => signOut()}>
                                    로그아웃
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link href="/auth/login">
                                    <Button variant="ghost" size="sm">
                                        로그인
                                    </Button>
                                </Link>
                                <Link href="/auth/register">
                                    <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                                        회원가입
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    )
}
