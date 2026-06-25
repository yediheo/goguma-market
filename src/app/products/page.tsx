import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { logout } from '@/app/actions/auth'
import { GogumaLogo } from '@/components/GogumaLogo'
import type { Product } from '@/app/actions/products'

// 가격을 1,000원 형태로 보기 좋게
function formatPrice(price: number) {
  return price === 0 ? '나눔 🎁' : `${price.toLocaleString('ko-KR')}원`
}

// 판매 상태를 한글 배지로
const STATUS_LABEL: Record<Product['status'], string> = {
  selling: '판매중',
  reserved: '예약중',
  sold: '판매완료',
}
const STATUS_STYLE: Record<Product['status'], string> = {
  selling: 'bg-green-100 text-green-700',
  reserved: 'bg-yellow-100 text-yellow-700',
  sold: 'bg-gray-200 text-gray-500',
}

export default async function ProductsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <header className="bg-white shadow-sm border-b-2 border-green-100">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <GogumaLogo size={38} />
            <span className="text-2xl font-bold text-green-600">고구마마켓</span>
          </Link>
          <nav className="flex items-center gap-3">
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

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-green-800">동네 중고거래</h1>
            <p className="text-green-600 mt-1">이웃들이 내놓은 물건을 둘러보세요</p>
          </div>
          {user && (
            <Link
              href="/products/new"
              className="bg-green-500 text-white px-5 py-3 rounded-full font-semibold hover:bg-green-600 transition shadow-md whitespace-nowrap"
            >
              + 물건 팔기
            </Link>
          )}
        </div>

        {!products || products.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm border border-green-100 p-16 text-center">
            <div className="text-5xl mb-4">📦</div>
            <p className="text-green-700 font-medium text-lg">아직 등록된 물건이 없어요</p>
            <p className="text-green-600 text-sm mt-1">첫 번째 물건을 등록해 보세요!</p>
            {user && (
              <Link
                href="/products/new"
                className="inline-block mt-6 bg-green-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-600 transition"
              >
                + 물건 팔기
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {(products as Product[]).map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden hover:shadow-md hover:border-green-200 transition flex flex-col"
              >
                <div className="relative w-full aspect-square bg-green-50">
                  {p.image_urls?.length > 0 ? (
                    <Image
                      src={p.image_urls[0]}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-5xl">🍠</div>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h2 className="text-lg font-bold text-green-800 line-clamp-1">{p.title}</h2>
                  <span className={`shrink-0 text-xs font-semibold px-2 py-1 rounded-full ${STATUS_STYLE[p.status]}`}>
                    {STATUS_LABEL[p.status]}
                  </span>
                </div>
                <p className="text-green-600 text-sm line-clamp-2 flex-1 min-h-[2.5rem]">
                  {p.description || '설명이 없어요'}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold text-green-700">{formatPrice(p.price)}</span>
                  <span className="text-xs text-green-500">{p.seller_nickname}</span>
                </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
