
import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('Missing Supabase environment variables in .env.local')
    process.exit(1)
}

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    }
)

const USER_EMAIL = 'seed_test_v2@example.com'
const USER_PASSWORD = 'password123'
const USER_NAME = 'Test Developer'
const AVATAR_URL = 'https://api.dicebear.com/7.x/initials/svg?seed=Test'

async function seed() {
    console.log('🌱 Starting seed...')

    // 1. Create User
    console.log('Creating/Signing in user...')
    let user
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email: USER_EMAIL,
        password: USER_PASSWORD,
    })

    if (signInError) {
        if (signInError.message.includes('Invalid login credentials')) {
            // Try sign up
            const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
                email: USER_EMAIL,
                password: USER_PASSWORD,
                options: {
                    data: {
                        full_name: USER_NAME,
                        avatar_url: AVATAR_URL,
                    }
                }
            })
            if (signUpError) {
                console.error('Error creating user:', signUpError.message)
                return
            }
            user = signUpData.user
            console.log('Created new user:', user?.id)
        } else {
            console.error('Error signing in:', signInError.message)
            return
        }
    } else {
        user = signInData.user
        console.log('Signed in existing user:', user?.id)
    }

    if (!user) {
        console.error('Failed to get user')
        return
    }

    // 2. Create Posts
    console.log('Creating posts...')
    const categories = ['Tech', 'Life', 'Review', 'Tutorial']
    const images = [
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80', // Code
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80', // Code light
        'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80', // Code dark
        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80', // Laptop
    ]

    const posts = Array.from({ length: 20 }).map((_, i) => ({
        title: `블로그 포스트 제목 ${i + 1} - ${categories[i % categories.length]}`,
        content: `이 포스트는 ${categories[i % categories.length]} 카테고리에 속하는 ${i + 1}번째 테스트 데이터입니다. 
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`,
        excerpt: `이것은 ${i + 1}번째 포스트의 요약입니다. 기술과 개발에 대한 이야기를 담고 있습니다.`,
        image_url: images[i % images.length],
        category: categories[i % categories.length],
        published: true,
        user_id: user.id,
        created_at: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString(), // Generate dates in past
    }))

    const { error: insertError } = await supabase.from('posts').insert(posts)

    if (insertError) {
        console.error('Error inserting posts:', insertError.message)
    } else {
        console.log(`✅ Successfully inserted ${posts.length} posts!`)
    }
}

seed().catch(console.error)
