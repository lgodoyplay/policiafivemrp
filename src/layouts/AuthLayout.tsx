import { Outlet } from 'react-router-dom'

import { AuthBackground, SessionGuard } from '@/components/auth'

export function AuthLayout() {
  return (
    <SessionGuard>
      <div className="grid min-h-screen bg-[var(--background)] lg:grid-cols-[1.1fr_1fr]">
        <AuthBackground />

        <section className="grid place-items-center px-4 py-8 md:px-8">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </section>
      </div>
    </SessionGuard>
  )
}
