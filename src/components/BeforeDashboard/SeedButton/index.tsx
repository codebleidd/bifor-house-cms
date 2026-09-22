'use client'

import React, { Fragment, useCallback, useState } from 'react'
import { toast } from '@payloadcms/ui'

import './index.scss'

const SuccessMessage: React.FC = () => (
  <div>
    Baza zasilona przykładową treścią! Możesz teraz{' '}
    <a target="_blank" href="/">
      zobaczyć stronę
    </a>
  </div>
)

export const SeedButton: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [seeded, setSeeded] = useState(false)
  const [error, setError] = useState<null | string>(null)

  const handleClick = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault()

      if (seeded) {
        toast.info('Baza jest już zasilona przykładową treścią.')
        return
      }
      if (loading) {
        toast.info('Zasilanie bazy jest już w toku.')
        return
      }
      if (error) {
        toast.error('Wystąpił błąd, odśwież stronę i spróbuj ponownie.')
        return
      }

      setLoading(true)

      try {
        toast.promise(
          new Promise((resolve, reject) => {
            try {
              fetch('/next/seed', { method: 'POST', credentials: 'include' })
                .then((res) => {
                  if (res.ok) {
                    resolve(true)
                    setSeeded(true)
                  } else {
                    reject('Wystąpił błąd podczas zasilania bazy.')
                  }
                })
                .catch((error) => {
                  reject(error)
                })
            } catch (error) {
              reject(error)
            }
          }),
          {
            loading: 'Zasilanie bazy przykładową treścią...',
            success: <SuccessMessage />,
            error: 'Wystąpił błąd podczas zasilania bazy.',
          },
        )
      } catch (err) {
        const error = err instanceof Error ? err.message : String(err)
        setError(error)
      }
    },
    [loading, seeded, error],
  )

  let message = ''
  if (loading) message = ' (zasilanie w toku...)'
  if (seeded) message = ' (gotowe!)'
  if (error) message = ` (błąd: ${error})`

  return (
    <Fragment>
      <button className="seedButton" onClick={handleClick}>
        Zasil bazę przykładową treścią
      </button>
      {message}
    </Fragment>
  )
}
