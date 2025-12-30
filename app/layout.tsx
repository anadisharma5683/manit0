import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Content Moderation',
  description: 'Real-time content moderation using AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#fafafa' }}>
        {children}
      </body>
    </html>
  )
}