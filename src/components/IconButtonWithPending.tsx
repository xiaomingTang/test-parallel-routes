'use client'

import { IconButton, type IconButtonProps } from '@mui/material'
import { useLinkStatus } from 'next/link'
import { useEffect, useState } from 'react'

export function IconButtonWithPending(props: IconButtonProps) {
  const { pending } = useLinkStatus()
  const [delayedPending, setDelayedPending] = useState(false)

  useEffect(() => {
    let timeout: NodeJS.Timeout
    if (pending) {
      timeout = setTimeout(() => setDelayedPending(true), 200)
    } else {
      setDelayedPending(false)
    }
    return () => clearTimeout(timeout)
  }, [pending])

  return <IconButton loading={delayedPending} {...props} />
}
