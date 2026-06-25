import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { logout } from '@/app/actions/auth'
import { GogumaLogo } from '@/components/GogumaLogo'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const nickname = user.user_metadata?.nickname || user.email?.split('@')[0] || '고구마'

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <header className="bg-white shadow-sm border-b-2 border-green-100">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <GogumaLogo size={38} />
            <span className="text-2xl font-bold text-green-600">고구마마켓</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-green-700 font-medium">{nickname}님</span>
            <form action={logout}>
              <button className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-green-200 transition">
                로그아웃
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-sm border border-green-100 p-8 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <GogumaLogo size={42} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-green-800">안녕하세요, {nickname}님! 👋</h1>
              <p className="text-green-600 mt-1">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6">
            <div className="text-3xl mb-3">📦</div>
            <h2 className="text-lg font-bold text-green-800 mb-2">내 판매 물건</h2>
            <p className="text-green-600 text-sm mb-4">팔고 싶은 물건을 등록해 보세요</p>
            <Link href="/products/new" className="inline-block bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-600 transition">
              물건 등록하기
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6">
            <div className="text-3xl mb-3">🛒</div>
            <h2 className="text-lg font-bold text-green-800 mb-2">동네 둘러보기</h2>
            <p className="text-green-600 text-sm mb-4">이웃들이 내놓은 물건을 구경해요</p>
            <Link href="/products" className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-200 transition">
              둘러보기
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6">
            <div className="text-3xl mb-3">💬</div>
            <h2 className="text-lg font-bold text-green-800 mb-2">채팅</h2>
            <p className="text-green-600 text-sm">진행 중인 채팅이 없어요</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6">
            <div className="text-3xl mb-3">⭐</div>
            <h2 className="text-lg font-bold text-green-800 mb-2">거래 후기</h2>
            <p className="text-green-600 text-sm">아직 거래 후기가 없어요</p>
          </div>
        </div>
      </div>
    </main>
  )
}
