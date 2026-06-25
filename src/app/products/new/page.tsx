import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createProduct } from '@/app/actions/products'
import { ProductForm } from '@/components/ProductForm'
import { GogumaLogo } from '@/components/GogumaLogo'

export default async function NewProductPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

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
          <h1 className="text-2xl font-bold text-green-800 mb-1">물건 팔기 📦</h1>
          <p className="text-green-600 mb-6">팔고 싶은 물건을 등록해 보세요</p>
          <ProductForm action={createProduct} submitLabel="등록하기" cancelHref="/products" />
        </div>
      </div>
    </main>
  )
}
