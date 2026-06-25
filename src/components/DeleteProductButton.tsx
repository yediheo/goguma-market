'use client'

import { deleteProduct } from '@/app/actions/products'

export function DeleteProductButton({ id }: { id: string }) {
  function confirmDelete(e: React.FormEvent<HTMLFormElement>) {
    if (!window.confirm('정말 삭제할까요? 삭제하면 되돌릴 수 없어요.')) {
      e.preventDefault()
    }
  }

  async function handleDelete(formData: FormData) {
    const result = await deleteProduct(formData)
    // 성공하면 목록으로 이동(redirect)하므로 여기로 안 옴
    if (result?.error) window.alert(result.error)
  }

  return (
    <form action={handleDelete} onSubmit={confirmDelete}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="bg-red-50 text-red-600 border border-red-200 px-5 py-3 rounded-xl font-semibold hover:bg-red-100 transition"
      >
        삭제
      </button>
    </form>
  )
}
