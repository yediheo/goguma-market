'use client'

import Link from 'next/link'
import { useState } from 'react'
import { signup } from '@/app/actions/auth'
import { GogumaLogo } from '@/components/GogumaLogo'

export default function SignupPage() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    const password = formData.get('password') as string
    const confirm = formData.get('confirm') as string
    if (password !== confirm) {
      setError('비밀번호가 일치하지 않아요.')
      return
    }
    setLoading(true)
    setError('')
    const result = await signup(formData)
    if (result?.error) {
      setError(result.error)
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
            <div className="text-5xl mb-3">🌱</div>
            <h1 className="text-2xl font-bold text-green-800">처음 오셨나요?</h1>
            <p className="text-green-600 mt-1">고구마마켓 회원이 되어보세요!</p>
          </div>

          <form action={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-green-700 mb-1">닉네임</label>
              <input
                name="nickname"
                type="text"
                required
                placeholder="고구마덕후"
                className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-green-400 transition placeholder:text-gray-300"
              />
            </div>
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
                minLength={6}
                placeholder="6자 이상 입력해주세요"
                className="w-full border-2 border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:border-green-400 transition placeholder:text-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-green-700 mb-1">비밀번호 확인</label>
              <input
                name="confirm"
                type="password"
                required
                placeholder="비밀번호를 다시 입력해주세요"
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
              {loading ? '가입 중...' : '회원가입'}
            </button>
          </form>

          <p className="text-center text-sm text-green-600 mt-6">
            이미 회원이신가요?{' '}
            <Link href="/login" className="font-semibold text-green-700 hover:underline">
              로그인
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
