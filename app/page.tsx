"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const categories = [
    {
      name: "Cookies",
      image: "/products/category_cookies.jpg",
      href: "/products/cookies",
    },
    {
      name: "Shortbreads",
      image: "/products/category_shortbreads.PNG",
      href: "/products/shortbreads",
    },
    {
      name: "Crackers",
      image: "/products/category_crackers.jpeg",
      href: "/products/crackers",
    },
    {
      name: "Gluten-Free",
      image: "/products/category_gluten_free.jpg",
      href: "/products/gluten-free",
    },
    {
      name: "Desserts",
      image: "/products/category_single_serve_desserts.jpg",
      href: "/products/desserts",
    },
    {
      name: "Cakes",
      image: "/products/category_cakes.jpg",
      href: "/products/cakes",
    },
  ];

  // Background carousel images
  const heroImages = [
    "/homepage/brookie.jpg",
    "/homepage/GFOptions.jpg",
    "/homepage/Multi.jpg",
    "/products/category_cookies.jpg",
    "/products/category_shortbreads.PNG",
    "/products/category_crackers.jpeg",
    "/products/category_gluten_free.jpg",
    "/products/category_single_serve_desserts.jpg",
    "/products/category_cakes.jpg",
  ];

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
            <Link href="#menu" className="hover:text-[#B8897C] transition-colors">
              Menu
            </Link>
            <Link href="#about" className="hover:text-[#B8897C] transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-[#B8897C] transition-colors">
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

      {/* Hero Section with Scrolling Carousel Background */}
      <section className="relative min-h-[80vh] overflow-hidden">
        {/* Scrolling Background Carousel */}
        <div className="absolute inset-0 flex">
          <div className="flex animate-scroll">
            {/* First set of images */}
            {heroImages.map((image, index) => (
              <div
                key={`first-${index}`}
                className="relative w-[100vw] md:w-[50vw] shrink-0"
              >
                <Image
                  src={image}
                  alt={`Hero ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index < 3}
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {heroImages.map((image, index) => (
              <div
                key={`second-${index}`}
                className="relative w-[100vw] md:w-[50vw] shrink-0"
              >
                <Image
                  src={image}
                  alt={`Hero ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 z-10" />

        {/* Hero Content */}
        <div className="relative z-20 flex min-h-[80vh] items-center justify-center px-4 py-20">
          <div className="mx-auto max-w-4xl text-center text-white">
            <h1 className="mb-6 text-5xl font-serif md:text-7xl drop-shadow-lg">
              Where Every Crumb Tells a Story
            </h1>
            <p className="mb-8 text-2xl md:text-3xl font-light drop-shadow-md">
              Handmade • Heart-Baked
            </p>
            <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed md:text-xl drop-shadow-md">
              Experience the artistry of traditional baking with premium ingredients, crafted with love.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#menu"
                className="w-full sm:w-auto rounded-full bg-white px-8 py-4 text-lg font-medium text-[#B8897C] transition-all hover:bg-[#F5F1ED] hover:shadow-xl"
              >
                Explore Menu
              </a>
              <a
                href="https://wa.me/919116149993"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto rounded-full border-2 border-white bg-transparent px-8 py-4 text-lg font-medium text-white transition-all hover:bg-white hover:text-[#B8897C]"
              >
                Place Order
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Categories */}
      <section id="menu" className="bg-[#F5F1ED] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-serif text-[#B8897C] md:text-5xl">
              Our Menu
            </h2>
            <p className="text-lg text-[#8B7355]">
              Explore our handcrafted collection
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-3xl font-medium text-[#B8897C]">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Brand Focused */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div className="order-2 md:order-1">
                <h2 className="mb-6 text-4xl font-serif text-[#B8897C] md:text-5xl">
                  Discover Crumbs & Co.
                </h2>
                <div className="space-y-6 text-lg leading-relaxed text-[#8B7355]">
                  <p>
                    Every creation at Crumbs & Co is more than just a baked good—it's a story of passion, tradition, and the timeless joy of sharing something made with care.
                  </p>
                  <p>
                    From signature cookies to decadent cakes, each item is handcrafted using premium ingredients and traditional techniques that honor the art of baking.
                  </p>
                  <p>
                    Based in the heart of Jodhpur, we bring you the perfect blend of heritage and innovation in every bite, creating moments worth savoring.
                  </p>
                  <div className="mt-8 border-l-4 border-[#B8897C] pl-6">
                    <p className="text-xl font-medium italic text-[#B8897C]">
                      "Handmade. Heart-Baked. Made in Jodhpur."
                    </p>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <Image
                    src="/homepage/Owner.jpg"
                    alt="The heart behind Crumbs & Co"
                    width={600}
                    height={800}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Order */}
      <section className="bg-gradient-to-br from-[#B8897C] to-[#A67968] py-16 text-white md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-4xl font-serif md:text-5xl">
            Ready to Order?
          </h2>
          <p className="mb-12 text-lg text-[#F5F1ED] md:text-xl">
            Get in touch with us on WhatsApp or follow us on Instagram
          </p>
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <a
              href="https://wa.me/919116149993"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full max-w-sm items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-lg font-medium text-white transition-all hover:bg-[#20BD5A] hover:shadow-xl sm:w-auto"
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp Us
            </a>
            <a
              href="https://instagram.com/crumbsandco"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full max-w-sm items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] px-8 py-4 text-lg font-medium text-white transition-all hover:shadow-xl sm:w-auto"
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              Follow on Instagram
            </a>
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

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
