import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { GogumaLogo } from '@/components/GogumaLogo'
import { DeleteProductButton } from '@/components/DeleteProductButton'
import type { Product } from '@/app/actions/products'

function formatPrice(price: number) {
  return price === 0 ? '나눔 🎁' : `${price.toLocaleString('ko-KR')}원`
}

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

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single<Product>()

  if (!product) notFound()

  const isOwner = user?.id === product.user_id

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <header className="bg-white shadow-sm border-b-2 border-green-100">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <GogumaLogo size={38} />
            <span className="text-2xl font-bold text-green-600">고구마마켓</span>
          </Link>
          <Link href="/products" className="text-green-700 hover:text-green-900 font-medium text-sm">
            ← 목록으로
          </Link>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-3xl shadow-sm border border-green-100 p-8">
          {/* 사진 */}
          {product.image_urls?.length > 0 ? (
            <div className="mb-6">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-green-50">
                <Image
                  src={product.image_urls[0]}
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  className="object-cover"
                  priority
                />
              </div>
              {product.image_urls.length > 1 && (
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {product.image_urls.slice(1).map((url) => (
                    <div key={url} className="relative aspect-square rounded-xl overflow-hidden bg-green-50">
                      <Image src={url} alt={product.title} fill sizes="160px" className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="mb-6 w-full aspect-square rounded-2xl bg-green-50 flex items-center justify-center text-7xl">
              🍠
            </div>
          )}

          <div className="flex items-start justify-between gap-3 mb-4">
            <h1 className="text-3xl font-bold text-green-800">{product.title}</h1>
            <span className={`shrink-0 text-sm font-semibold px-3 py-1 rounded-full ${STATUS_STYLE[product.status]}`}>
              {STATUS_LABEL[product.status]}
            </span>
          </div>

          <p className="text-3xl font-bold text-green-700 mb-6">{formatPrice(product.price)}</p>

          <div className="flex items-center gap-2 text-sm text-green-600 border-y border-green-100 py-4 mb-6">
            <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">🍠</span>
            <span className="font-medium text-green-700">{product.seller_nickname}</span>
            <span className="text-green-300">·</span>
            <span>{formatDate(product.created_at)}</span>
          </div>

          <p className="text-gray-700 whitespace-pre-wrap leading-relaxed min-h-[6rem]">
            {product.description || '설명이 없어요.'}
          </p>

          {isOwner && (
            <div className="flex gap-3 mt-8 pt-6 border-t border-green-100">
              <Link
                href={`/products/${product.id}/edit`}
                className="flex-1 text-center bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition"
              >
                수정
              </Link>
              <DeleteProductButton id={product.id} />
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
