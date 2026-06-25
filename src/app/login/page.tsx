'use client'

import Link from 'next/link'
import { useState } from 'react'
import { login } from '@/app/actions/auth'
import { GogumaLogo } from '@/components/GogumaLogo'

export default function LoginPage() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError('')
    const result = await login(formData)
    if (result?.error) {
      setError('이메일 또는 비밀번호가 올바르지 않아요.')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
      <header className="bg-white shadow-sm border-b-2 border-green-100">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <GogumaLogo size={38} />
            <span className="text-2xl font-bold text-green-600">고구마마켓</span>
          </Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl shadow-lg border border-green-100 p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">👋</div>
            <h1 className="text-2xl font-bold text-green-800">다시 만나요!</h1>
            <p className="text-green-600 mt-1">고구마마켓에 로그인하세요</p>
          </div>

          <form action={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-green-700 mb-1">이메일</label>
              <input
                name="email"
                type="email"
                required
                placeholder="hello@goguma.com"
                className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-green-400 transition placeholder:text-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-green-700 mb-1">비밀번호</label>
              <input
                name="password"
                type="password"
                required
                placeholder="••••••••"
                className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-green-400 transition placeholder:text-gray-300"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold text-lg hover:bg-green-600 transition disabled:opacity-60 mt-2"
            >
              {loading ? '로그인 중...' : '로그인'}
            </button>
          </form>

          <p className="text-center text-sm text-green-600 mt-6">
            아직 회원이 아니신가요?{' '}
            <Link href="/signup" className="font-semibold text-green-700 hover:underline">
              회원가입
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
