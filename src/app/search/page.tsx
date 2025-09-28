'use client'

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import { AppBar, Container, IconButton, Toolbar, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import { SearchPageContent } from './page.content'

export default function Index() {
  const router = useRouter()
  return (
    <>
      <AppBar position='static' color='primary' enableColorOnDark>
        <Toolbar variant='dense'>
          <IconButton edge='start' color='inherit' aria-label='back' onClick={() => router.back()}>
            <ChevronLeftIcon />
          </IconButton>
          <Typography variant='h6' noWrap>
            Search
          </Typography>
        </Toolbar>
      </AppBar>
      <Container sx={{ p: 2 }}>
        <SearchPageContent />
      </Container>
    </>
  )
}
