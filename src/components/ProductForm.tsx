'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import type { Product } from '@/app/actions/products'

type Props = {
  // 폼을 제출하면 실행되는 동작 (새 글: createProduct / 수정: updateProduct)
  action: (formData: FormData) => Promise<{ error?: string } | void>
  // 수정할 때 기존 값을 채워줌
  defaultValues?: Partial<Product>
  submitLabel: string
  cancelHref: string
}

const MAX_IMAGES = 5

export function ProductForm({ action, defaultValues, submitLabel, cancelHref }: Props) {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  // 현재 등록된 사진 주소 목록 (기존 + 새로 올린 것)
  const [images, setImages] = useState<string[]>(defaultValues?.image_urls ?? [])

  const supabase = createClient()

  // 사진을 고르면 곧바로 보관함(Storage)에 올림
  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    e.target.value = '' // 같은 파일 다시 고를 수 있도록 초기화
    if (files.length === 0) return

    if (images.length + files.length > MAX_IMAGES) {
      setError(`사진은 최대 ${MAX_IMAGES}장까지 올릴 수 있어요.`)
      return
    }

    setError('')
    setUploading(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setError('로그인이 필요해요.')
      setUploading(false)
      return
    }

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setError('이미지 파일만 올릴 수 있어요.')
        continue
      }
      const ext = file.name.split('.').pop() || 'jpg'
      const path = `${user.id}/${crypto.randomUUID()}.${ext}`
      const { error: upErr } = await supabase.storage
        .from('product-images')
        .upload(path, file, { cacheControl: '3600', upsert: false })

      if (upErr) {
        setError('사진 올리기에 실패했어요. 다시 시도해 주세요.')
        continue
      }

      const { data } = supabase.storage.from('product-images').getPublicUrl(path)
      setImages((prev) => [...prev, data.publicUrl])
    }

    setUploading(false)
  }

  function removeImage(url: string) {
    setImages((prev) => prev.filter((u) => u !== url))
  }

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError('')
    // 사진 주소 목록을 함께 전달
    formData.set('image_urls', JSON.stringify(images))
    const result = await action(formData)
    // 성공하면 다른 페이지로 이동(redirect)하므로 여기로 안 옴
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      {/* 사진 올리기 */}
      <div>
        <label className="block text-sm font-medium text-green-700 mb-1">
          사진 <span className="text-green-400 font-normal">({images.length}/{MAX_IMAGES})</span>
        </label>
        <div className="flex flex-wrap gap-3">
          {images.map((url) => (
            <div key={url} className="relative w-24 h-24 rounded-xl overflow-hidden border border-green-200">
              <Image src={url} alt="상품 사진" fill sizes="96px" className="object-cover" />
              <button
                type="button"
                onClick={() => removeImage(url)}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/50 text-white text-sm leading-none hover:bg-black/70"
                aria-label="사진 빼기"
              >
                ×
              </button>
            </div>
          ))}

          {images.length < MAX_IMAGES && (
            <label className="w-24 h-24 rounded-xl border-2 border-dashed border-green-300 flex flex-col items-center justify-center text-green-400 cursor-pointer hover:border-green-400 hover:text-green-500 transition">
              <span className="text-2xl leading-none">＋</span>
              <span className="text-xs mt-1">{uploading ? '올리는 중...' : '사진 추가'}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFiles}
                disabled={uploading}
                className="hidden"
              />
            </label>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-green-700 mb-1">제목</label>
        <input
          name="title"
          type="text"
          required
          defaultValue={defaultValues?.title}
          placeholder="예) 거의 새 고구마 박스 팔아요"
          className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-green-400 transition placeholder:text-gray-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-green-700 mb-1">가격 (원)</label>
        <input
          name="price"
          type="number"
          min={0}
          defaultValue={defaultValues?.price ?? 0}
          placeholder="0 (무료 나눔)"
          className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-green-400 transition placeholder:text-gray-300"
        />
        <p className="text-xs text-green-500 mt-1">0원으로 두면 무료 나눔이 돼요.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-green-700 mb-1">판매 상태</label>
        <select
          name="status"
          defaultValue={defaultValues?.status ?? 'selling'}
          className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-green-400 transition bg-white"
        >
          <option value="selling">판매중</option>
          <option value="reserved">예약중</option>
          <option value="sold">판매완료</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-green-700 mb-1">설명</label>
        <textarea
          name="description"
          rows={6}
          defaultValue={defaultValues?.description}
          placeholder="물건 상태, 거래 방법 등을 자세히 적어주세요."
          className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-green-400 transition placeholder:text-gray-300 resize-none"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <Link
          href={cancelHref}
          className="flex-1 text-center bg-green-100 text-green-700 py-3 rounded-xl font-semibold hover:bg-green-200 transition"
        >
          취소
        </Link>
        <button
          type="submit"
          disabled={loading || uploading}
          className="flex-1 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition disabled:opacity-60"
        >
          {loading ? '저장 중...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
