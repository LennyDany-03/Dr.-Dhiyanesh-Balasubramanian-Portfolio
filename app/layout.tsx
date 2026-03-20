import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['400', '500', '600', '700'],
})

export const metadata = {
  title: 'Dr. Dhiyanesh Balasubramanian | Assistant Professor, CSE',
  description:
    'Portfolio of Dr. B. Dhiyanesh — Assistant Professor at Hindusthan College of Engineering and Technology, Coimbatore.',
  keywords: ['Dr Dhiyanesh', 'HCET Coimbatore', 'CSE', 'Cloud Computing', 'Network Security'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#050B14] text-slate-50 antialiased font-body overflow-x-hidden selection:bg-white/20 selection:text-white">
        <div className="flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}