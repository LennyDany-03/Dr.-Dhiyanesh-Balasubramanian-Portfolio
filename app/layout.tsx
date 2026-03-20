import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  weight: ['300', '400', '500'],
})

export const metadata = {
  title: 'Dr. Dhiyanesh Balasubramanian | Assistant Professor, CSE',
  description:
    'Portfolio of Dr. B. Dhiyanesh — Assistant Professor at Hindusthan College of Engineering and Technology, Coimbatore. Expert in Cloud Computing, Network Security, Cyber Security and Biometrics.',
  keywords: ['Dr Dhiyanesh', 'HCET Coimbatore', 'CSE', 'Cloud Computing', 'Network Security'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="bg-[#F7F6F2] text-[#1A1917] antialiased font-dm">
        {children}
      </body>
    </html>
  )
}