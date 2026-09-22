'use client'

import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import { cn } from '@/utilities/ui'
import { getClientSideURL } from '@/utilities/getURL'

import './index.scss'

/**
 * Polish replacement for `@payloadcms/admin-bar`, whose button texts are
 * hard-coded in English. Shows only when a Payload user is logged in.
 */

type MeResponse = { user?: { email?: string; id?: number | string } | null }

const baseClass = 'admin-bar'

export const AdminBar: React.FC<{ adminBarProps?: { preview?: boolean } }> = ({
  adminBarProps,
}) => {
  const preview = Boolean(adminBarProps?.preview)
  const [email, setEmail] = useState<string | null>(null)
  const router = useRouter()
  const cmsURL = getClientSideURL()

  useEffect(() => {
    let cancelled = false
    fetch(`${cmsURL}/api/users/me`, { credentials: 'include' })
      .then((res) => (res.ok ? (res.json() as Promise<MeResponse>) : null))
      .then((data) => {
        if (!cancelled) setEmail(data?.user?.email ?? null)
      })
      .catch(() => {
        if (!cancelled) setEmail(null)
      })
    return () => {
      cancelled = true
    }
  }, [cmsURL])

  if (!email) return null

  const exitPreview = () => {
    fetch('/next/exit-preview').then(() => {
      router.push('/')
      router.refresh()
    })
  }

  return (
    <div
      className={cn(
        baseClass,
        'fixed inset-x-0 bottom-0 z-70 border-t border-white/10 bg-bg-1/95 py-3 text-ink backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-2 px-4 text-sm sm:px-8">
        <a href={`${cmsURL}/admin`} className="font-semibold">
          Panel
        </a>
        <span className="text-muted-2">{email}</span>
        <a href={`${cmsURL}/admin/collections/pages/create`} className="font-medium">
          Nowa strona
        </a>
        {preview && (
          <button type="button" onClick={exitPreview} className="cursor-pointer font-medium">
            Wyjdź z trybu podglądu
          </button>
        )}
        <a href={`${cmsURL}/admin/logout`} className="ml-auto font-medium">
          Wyloguj
        </a>
      </div>
    </div>
  )
}
