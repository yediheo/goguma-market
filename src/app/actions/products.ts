'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

// 판매글 한 건의 모양(타입)
export type Product = {
  id: string
  user_id: string
  seller_nickname: string
  title: string
  description: string
  price: number
  status: 'selling' | 'reserved' | 'sold'
  created_at: string
  updated_at: string
}

// 폼에서 받은 값을 깔끔하게 정리
function parseForm(formData: FormData) {
  const title = (formData.get('title') as string)?.trim()
  const description = (formData.get('description') as string)?.trim() ?? ''
  const priceRaw = (formData.get('price') as string)?.replace(/[^0-9]/g, '')
  const price = priceRaw ? parseInt(priceRaw, 10) : 0
  const status = (formData.get('status') as Product['status']) || 'selling'
  return { title, description, price, status }
}

// 1. 새 판매글 만들기 (Create)
export async function createProduct(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: '로그인이 필요해요.' }

  const { title, description, price, status } = parseForm(formData)
  if (!title) return { error: '제목을 입력해 주세요.' }

  const nickname =
    user.user_metadata?.nickname || user.email?.split('@')[0] || '고구마'

  const { data, error } = await supabase
    .from('products')
    .insert({
      user_id: user.id,
      seller_nickname: nickname,
      title,
      description,
      price,
      status,
    })
    .select('id')
    .single()

  if (error) return { error: '등록에 실패했어요. 잠시 후 다시 시도해 주세요.' }

  revalidatePath('/products')
  redirect(`/products/${data.id}`)
}

// 2. 판매글 수정하기 (Update)
export async function updateProduct(id: string, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: '로그인이 필요해요.' }

  const { title, description, price, status } = parseForm(formData)
  if (!title) return { error: '제목을 입력해 주세요.' }

  const { error } = await supabase
    .from('products')
    .update({ title, description, price, status, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('user_id', user.id) // 본인 글만

  if (error) return { error: '수정에 실패했어요. 잠시 후 다시 시도해 주세요.' }

  revalidatePath('/products')
  revalidatePath(`/products/${id}`)
  redirect(`/products/${id}`)
}

// 3. 판매글 삭제하기 (Delete)
export async function deleteProduct(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: '로그인이 필요해요.' }

  const id = formData.get('id') as string

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id) // 본인 글만

  if (error) return { error: '삭제에 실패했어요.' }

  revalidatePath('/products')
  redirect('/products')
}
