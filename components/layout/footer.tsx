import Link from 'next/link'
import { MapPin, Phone, Mail, Share2 } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-white text-lg font-bold mb-4">
              {process.env.NEXT_PUBLIC_GURUDWARA_NAME || 'Gurudwara Sahib'}
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Dedicated to serving the community through Sikh values of seva (selfless service),
              simran (meditation), and sangat (congregation).
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-orange-500 transition-colors" aria-label="Facebook">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors" aria-label="Twitter">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors" aria-label="Instagram">
                <Share2 className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-orange-500 transition-colors" aria-label="YouTube">
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/events" className="hover:text-orange-500 transition-colors">
                  Events Calendar
                </Link>
              </li>
              <li>
                <Link href="/donations" className="hover:text-orange-500 transition-colors">
                  Make a Donation
                </Link>
              </li>
              <li>
                <Link href="/volunteers" className="hover:text-orange-500 transition-colors">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-orange-500 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{process.env.NEXT_PUBLIC_GURUDWARA_ADDRESS || 'Address not set'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>{process.env.NEXT_PUBLIC_GURUDWARA_PHONE || 'Phone not set'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>{process.env.NEXT_PUBLIC_GURUDWARA_EMAIL || 'Email not set'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm">
          <p>
            &copy; {currentYear} {process.env.NEXT_PUBLIC_GURUDWARA_NAME || 'Gurudwara Sahib'}.
            All rights reserved.
          </p>
          <p className="mt-2 text-gray-500">
            Built with ❤️ using Next.js & Supabase
          </p>
        </div>
      </div>
    </footer>
  )
}
