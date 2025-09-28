import '@/global/index.css'

import { Providers } from '@/global'

export default function RootLayout({
  children,
  search,
}: Readonly<{
  children: React.ReactNode
  search?: React.ReactNode
}>) {
  return (
    <html lang='zh-CN'>
      <body>
        <Providers>
          {children}
          {search}
        </Providers>
      </body>
    </html>
  )
}
