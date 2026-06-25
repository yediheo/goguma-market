import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { logout } from '@/app/actions/auth'
import { GogumaLogo } from '@/components/GogumaLogo'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* 헤더 */}
      <header className="bg-white shadow-sm border-b-2 border-green-100">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <GogumaLogo size={38} />
            <span className="text-2xl font-bold text-green-600">고구마마켓</span>
          </Link>
          <nav className="flex items-center gap-3">
            <Link href="/products" className="text-green-700 hover:text-green-900 font-medium">
              둘러보기
            </Link>
            {user ? (
              <>
                <Link href="/dashboard" className="text-green-700 hover:text-green-900 font-medium">
                  내 마켓
                </Link>
                <form action={logout}>
                  <button className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-green-200 transition">
                    로그아웃
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="text-green-700 hover:text-green-900 font-medium">
                  로그인
                </Link>
                <Link href="/signup" className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition">
                  회원가입
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* 히어로 섹션 */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="flex justify-center mb-6">
          <GogumaLogo size={120} />
        </div>
        <h1 className="text-4xl font-bold text-green-800 mb-4">
          우리 동네 중고거래
        </h1>
        <p className="text-xl text-green-600 mb-8">
          고구마마켓에서 가깝고 따뜻한 거래를 시작해보세요!
        </p>
        {!user && (
          <div className="flex gap-4 justify-center">
            <Link href="/signup" className="bg-green-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-green-600 transition shadow-md">
              지금 시작하기
            </Link>
            <Link href="/login" className="bg-white text-green-600 border-2 border-green-400 px-8 py-3 rounded-full text-lg font-semibold hover:bg-green-50 transition">
              로그인
            </Link>
          </div>
        )}
        {user && (
          <Link href="/dashboard" className="bg-green-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-green-600 transition shadow-md inline-block">
            내 마켓 바로가기 →
          </Link>
        )}
      </section>

      {/* 특징 섹션 */}
      <section className="max-w-5xl mx-auto px-4 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: '🌿', title: '친환경 거래', desc: '물건을 나눠 지구를 지켜요' },
          { icon: '🤝', title: '동네 이웃과', desc: '가까운 이웃과 따뜻하게 거래' },
          { icon: '💚', title: '안전한 거래', desc: '믿을 수 있는 플랫폼에서' },
        ].map((item) => (
          <div key={item.title} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-green-100">
            <div className="text-4xl mb-3">{item.icon}</div>
            <h3 className="text-lg font-bold text-green-800 mb-2">{item.title}</h3>
            <p className="text-green-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
