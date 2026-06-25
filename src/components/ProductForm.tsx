'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Product } from '@/app/actions/products'

type Props = {
  // 폼을 제출하면 실행되는 동작 (새 글: createProduct / 수정: updateProduct)
  action: (formData: FormData) => Promise<{ error?: string } | void>
  // 수정할 때 기존 값을 채워줌
  defaultValues?: Partial<Product>
  submitLabel: string
  cancelHref: string
}

export function ProductForm({ action, defaultValues, submitLabel, cancelHref }: Props) {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError('')
    const result = await action(formData)
    // 성공하면 다른 페이지로 이동(redirect)하므로 여기로 안 옴
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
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
          disabled={loading}
          className="flex-1 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition disabled:opacity-60"
        >
          {loading ? '저장 중...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
