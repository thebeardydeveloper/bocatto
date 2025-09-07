import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bocatto',
  description: 'Encuentra una receta aleatoria según tus filtros.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}
