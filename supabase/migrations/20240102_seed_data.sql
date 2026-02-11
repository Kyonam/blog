
-- Create a seed user in auth.users
-- We use a fixed UUID to reference it easily.
-- Password hash is dummy; this user cannot be logged in unless we set a valid hash.
-- Using 'authenticated' role.
INSERT INTO auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    recovery_sent_at,
    last_sign_in_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    email_change,
    email_change_token_new,
    recovery_token
) VALUES (
    '00000000-0000-0000-0000-000000000000',
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'authenticated',
    'authenticated',
    'demo@devlog.com',
    '$2a$10$abcdefabcdefabcdefabcdefabcdefabcdefabcdefabcdefabcdef', -- Dummy hash
    now(),
    null,
    now(),
    '{"provider": "email", "providers": ["email"]}',
    '{"full_name": "Demo User", "avatar_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"}',
    now(),
    now(),
    '',
    '',
    '',
    ''
) ON CONFLICT (id) DO NOTHING;

-- Trigger on auth.users should create the profile automatically.
-- But just in case, we can upsert into public.profiles if needed. 
-- Since we are running as admin, RLS won't block us, but let's rely on trigger first.
-- (If trigger fails or doesn't run for direct SQL insert depending on config, we might need manual insert)
-- Actually, triggers DO run on SQL inserts.

-- Insert 10 sample posts
INSERT INTO public.posts (
    title,
    content,
    excerpt,
    image_url,
    category,
    published,
    user_id,
    created_at,
    updated_at
) VALUES 
(
    'Next.js 14의 새로운 기능 탐구',
    'Next.js 14가 출시되었습니다. Server Actions와 Turbopack의 안정화 등 다양한 기능이 추가되었습니다. 이 글에서는 주요 변경 사항을 살펴봅니다.',
    'Next.js 14의 Server Actions와 Turbopack 등 주요 기능을 알아봅니다.',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    'Tech',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '1 day',
    NOW() - INTERVAL '1 day'
),
(
    '효율적인 상태 관리를 위한 React Query 가이드',
    'React Query를 사용하여 서버 상태를 관리하는 방법을 다룹니다. 캐싱, 동기화, 백그라운드 업데이트 등을 쉽게 구현해보세요.',
    'React Query로 서버 상태 관리 마스터하기.',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
    'Tech',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '2 days',
    NOW() - INTERVAL '2 days'
),
(
    '개발자를 위한 생산성 도구 추천',
    'VS Code 확장 프로그램부터 터미널 도구까지, 개발 효율을 높여주는 다양한 도구들을 소개합니다.',
    '개발 생산성을 높여줄 필수 도구 모음.',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    'Review',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '3 days',
    NOW() - INTERVAL '3 days'
),
(
    'Tailwind CSS로 디자인 시스템 구축하기',
    'Tailwind CSS의 설정 기능을 활용하여 일관된 디자인 시스템을 구축하는 방법을 공유합니다.',
    'Tailwind CSS 커스터마이징과 디자인 시스템.',
    'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=800&q=80',
    'Tutorial',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '4 days',
    NOW() - INTERVAL '4 days'
),
(
    '2024년 웹 개발 트렌드 전망',
    'AI 기반 코딩, 서버 사이드 렌더링의 진화, 웹 어셈블리 등 2024년에 주목해야 할 기술 트렌드를 분석합니다.',
    '2024년 웹 개발의 주요 흐름을 미리 봅니다.',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80',
    'Life',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '5 days',
    NOW() - INTERVAL '5 days'
),
(
    'TypeScript 5.0 마이그레이션 후기',
    '대규모 프로젝트를 TypeScript 5.0으로 마이그레이션하면서 겪은 경험과 성능 개선 효과를 공유합니다.',
    'TS 5.0 업데이트 경험과 팁.',
    'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=800&q=80',
    'Tech',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '6 days',
    NOW() - INTERVAL '6 days'
),
(
    '클린 코드를 위한 5가지 원칙',
    '읽기 쉽고 유지보수하기 좋은 코드를 작성하기 위한 핵심 원칙들을 예제와 함께 설명합니다.',
    '유지보수하기 좋은 코드를 작성하는 법.',
    'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=800&q=80',
    'Tutorial',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '7 days',
    NOW() - INTERVAL '7 days'
),
(
    'Supabase로 백엔드 구축하기',
    'Supabase를 사용하여 인증, 데이터베이스, 스토리지 기능을 포함한 백엔드를 빠르게 구축하는 방법입니다.',
    'Supabase 시작하기 가이드.',
    'https://images.unsplash.com/photo-1550439062-609e1531270e?auto=format&fit=crop&w=800&q=80',
    'Tech',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '8 days',
    NOW() - INTERVAL '8 days'
),
(
    '개발자 번아웃 극복기',
    '치열한 개발 환경 속에서 번아웃을 겪고 이를 극복해낸 개인적인 경험담입니다.',
    '개발자로서의 멘탈 관리와 휴식.',
    'https://images.unsplash.com/photo-1499750310159-5b600aaf0378?auto=format&fit=crop&w=800&q=80',
    'Life',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '9 days',
    NOW() - INTERVAL '9 days'
),
(
    '최고의 기계식 키보드 리뷰',
    '개발자에게 추천하는 기계식 키보드 3종을 직접 써보고 비교했습니다. 타건감, 소음, 가격 등을 분석합니다.',
    '개발자를 위한 기계식 키보드 추천.',
    'https://images.unsplash.com/photo-1587829741301-3fa4220b3052?auto=format&fit=crop&w=800&q=80',
    'Review',
    true,
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    NOW() - INTERVAL '10 days',
    NOW() - INTERVAL '10 days'
);
