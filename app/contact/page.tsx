import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo/logo.jpg"
              alt="Crumbs & Co"
              width={80}
              height={80}
              priority
              className="rounded-lg"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-[#8B7355]">
            <Link href="/#menu" className="hover:text-[#B8897C] transition-colors">
              Menu
            </Link>
            <Link href="/#about" className="hover:text-[#B8897C] transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-[#B8897C] font-medium">
              Contact
            </Link>
            <a
              href="https://wa.me/919116149993"
              className="rounded-full bg-[#B8897C] px-6 py-2 text-white transition-all hover:bg-[#A67968]"
            >
              Order Now
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#F5F1ED] via-[#EDE6DF] to-[#F5F1ED] py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-5xl font-serif text-[#B8897C] md:text-6xl">
            Get in Touch
          </h1>
          <p className="text-xl text-[#8B7355]">
            We'd love to hear from you
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Contact Information */}
              <div className="space-y-3">
                {/* WhatsApp */}
                <div className="flex items-start gap-4 rounded-2xl bg-[#F5F1ED] p-6 transition-all hover:shadow-lg">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366]">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-xl font-medium text-[#8B7355]">WhatsApp</h3>
                    <p className="mb-3 text-[#8B7355]/80">Order directly or ask any questions</p>
                    <a
                      href="https://wa.me/919116149993"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#25D366] font-medium hover:underline"
                    >
                      +91 91161 49993
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4 rounded-2xl bg-[#F5F1ED] p-6 transition-all hover:shadow-lg">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]">
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-xl font-medium text-[#8B7355]">Instagram</h3>
                    <p className="mb-3 text-[#8B7355]/80">Follow for updates and delicious content</p>
                    <a
                      href="https://instagram.com/crumbsandco"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-[#FD1D1D] hover:underline"
                    >
                      @crumbsandco
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 rounded-2xl bg-[#F5F1ED] p-6 transition-all hover:shadow-lg">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B8897C]">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-xl font-medium text-[#8B7355]">Phone</h3>
                    <p className="mb-3 text-[#8B7355]/80">Give us a call</p>
                    <a
                      href="tel:+919116149993"
                      className="inline-flex items-center gap-2 font-medium text-[#B8897C] hover:underline"
                    >
                      +91 91161 49993
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps */}
              <div className="flex flex-col gap-6">
                <div className="flex-1 overflow-hidden rounded-2xl shadow-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227.0!2d73.0215648!3d26.2888734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDE3JzE5LjkiTiA3M8KwMDEnMTcuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '450px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                  />
                </div>
                <div className="text-center">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=D+82+Shankar+Nagar+Near+Pal+Road+Jodhpur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#B8897C] px-6 py-3 text-white transition-all hover:bg-[#A67968] hover:shadow-lg"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#8B7355] py-12 text-[#F5F1ED]">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3 md:text-left text-center">
            <div>
              <h3 className="mb-4 text-xl font-serif">Crumbs & Co.</h3>
              <p className="text-sm uppercase tracking-wide opacity-90">
                Handmade • Heart-Baked
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-medium">Visit Us</h4>
              <p className="text-sm opacity-90">
                D 82, Shankar Nagar<br />
                Near Pal Road, Jodhpur
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-medium">Contact</h4>
              <p className="text-sm opacity-90">
                <a href="tel:+919116149993" className="hover:text-white transition-colors">
                  +91 91161 49993
                </a>
              </p>
            </div>
          </div>
          <div className="mt-8 border-t border-[#F5F1ED]/20 pt-8 text-center text-sm opacity-75">
            <p>© 2024 Crumbs & Co. Where every crumb tells a story.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
