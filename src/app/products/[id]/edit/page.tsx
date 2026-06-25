import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { updateProduct } from '@/app/actions/products'
import { ProductForm } from '@/components/ProductForm'
import { GogumaLogo } from '@/components/GogumaLogo'
import type { Product } from '@/app/actions/products'

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single<Product>()

  if (!product) notFound()
  // 내 글이 아니면 상세로 돌려보냄
  if (product.user_id !== user.id) redirect(`/products/${id}`)

  // updateProduct(id, formData) 에서 id를 미리 채워 둠
  const updateAction = updateProduct.bind(null, id)

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <header className="bg-white shadow-sm border-b-2 border-green-100">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <GogumaLogo size={38} />
            <span className="text-2xl font-bold text-green-600">고구마마켓</span>
          </Link>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-4 py-10">
        <div className="bg-white rounded-3xl shadow-sm border border-green-100 p-8">
          <h1 className="text-2xl font-bold text-green-800 mb-1">물건 정보 수정 ✏️</h1>
          <p className="text-green-600 mb-6">바뀐 내용을 고쳐주세요</p>
          <ProductForm
            action={updateAction}
            defaultValues={product}
            submitLabel="수정 완료"
            cancelHref={`/products/${id}`}
          />
        </div>
      </div>
    </main>
  )
}
