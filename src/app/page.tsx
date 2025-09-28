import SearchIcon from '@mui/icons-material/Search'
import { AppBar, Container, Toolbar, Typography } from '@mui/material'
import type { Metadata } from 'next'
import Link from 'next/link'
import { IconButtonWithPending } from '@/components/IconButtonWithPending'

export const metadata: Metadata = {
  title: 'Index',
}

export default function Index() {
  return (
    <>
      <AppBar position='static'>
        <Toolbar variant='dense'>
          <Typography variant='h6' noWrap sx={{ flexGrow: 1 }}>
            Index
          </Typography>
          <Link href='/search'>
            <IconButtonWithPending color='inherit' aria-label='search' edge='end'>
              <SearchIcon />
            </IconButtonWithPending>
          </Link>
        </Toolbar>
      </AppBar>
      <Container sx={{ p: 2 }}>Index Page Content</Container>
    </>
  )
}
