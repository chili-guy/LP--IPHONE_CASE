import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Capa Fosca AG - Estilo Série 17',
  description: 'Transforme seu iPhone com acabamento fosco premium',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}





