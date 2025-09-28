'use client'

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Zoom } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { SearchPageContent } from '@/app/search/page.content'

export default function Index() {
  const router = useRouter()
  const [open, setOpen] = useState(true)

  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Dialog open={open} onClose={handleClose} slots={{ transition: Zoom }} onTransitionExited={() => router.back()}>
      <DialogTitle>search</DialogTitle>
      <DialogContent>
        <SearchPageContent />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} autoFocus>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  )
}
