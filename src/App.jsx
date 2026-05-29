import { useRef } from 'react';

export default function BoutiqueWebsite() {
  const aboutRef = useRef(null);
  const collectionRef = useRef(null);
  const contactRef = useRef(null);
  const reviewRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };
  const products = [
    {
      name: 'Elegant Saree Collection',
      image:
        'https://images.unsplash.com/photo-1610030469668-6e5f4f6f6e84?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Designer Handbags',
      image:
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Traditional Jewelry',
      image:
        'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-pink-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="fixed left-0 right-0 top-0 z-50 bg-white/90 shadow-md backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-pink-600">Maha Boutique</h1>

          <div className="flex gap-6 text-lg font-medium text-gray-700">
            <button
              onClick={() => scrollToSection(aboutRef)}
              className="transition hover:text-pink-600"
            >
              About
            </button>

            <button
              onClick={() => scrollToSection(collectionRef)}
              className="transition hover:text-pink-600"
            >
              Collection
            </button>

            <button
              onClick={() => scrollToSection(reviewRef)}
              className="transition hover:text-pink-600"
            >
              Reviews
            </button>

            <button
              onClick={() => scrollToSection(contactRef)}
              className="transition hover:text-pink-600"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="mb-4 text-5xl font-bold md:text-7xl">
            Maha Boutique
          </h1>
          <p className="max-w-2xl text-lg md:text-2xl">
            Discover stylish fashion, elegant traditional wear, and premium
            accessories crafted for every occasion.
          </p>
          <button className="mt-8 rounded-full bg-pink-500 px-8 py-3 text-lg font-semibold shadow-lg transition hover:bg-pink-600">
            Shop Now
          </button>
        </div>
      </section>

      {/* About Section */}
      <section
        ref={aboutRef}
        className="mx-auto max-w-6xl px-6 py-20"
      >
        <div className="grid items-center gap-10 md:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
            alt="Boutique Fashion"
            className="rounded-3xl shadow-2xl"
          />

          <div>
            <h2 className="mb-4 text-4xl font-bold text-pink-600">
              About Our Boutique
            </h2>
            <p className="mb-4 text-lg leading-8 text-gray-700">
              Maha Boutique offers a beautiful collection of ethnic wear,
              modern fashion, handbags, jewelry, and custom designs for women
              who love elegance and style.
            </p>
            <p className="text-lg leading-8 text-gray-700">
              Visit our boutique to explore handpicked fashion collections with
              affordable prices and premium quality.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section ref={collectionRef} className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-4xl font-bold text-pink-600">
            Trending Collections
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {products.map((item, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl bg-pink-50 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-80 w-full object-cover"
                />

                <div className="p-6 text-center">
                  <h3 className="text-2xl font-semibold">{item.name}</h3>
                  <button className="mt-4 rounded-full bg-pink-500 px-6 py-2 text-white transition hover:bg-pink-600">
                    View Collection
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={reviewRef} className="bg-pink-100 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="mb-12 text-4xl font-bold text-pink-700">
            What Customers Say
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 shadow-lg">
              <p className="text-gray-700">
                “Amazing collection and beautiful designs. I loved the sarees!”
              </p>
              <h4 className="mt-4 font-bold text-pink-600">Priya</h4>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-lg">
              <p className="text-gray-700">
                “The boutique has premium quality dresses at affordable prices.”
              </p>
              <h4 className="mt-4 font-bold text-pink-600">Sneha</h4>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-lg">
              <p className="text-gray-700">
                “Excellent customer service and trendy fashion collections.”
              </p>
              <h4 className="mt-4 font-bold text-pink-600">Anjali</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section ref={contactRef} className="py-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-2xl">
          <h2 className="mb-6 text-center text-4xl font-bold text-pink-600">
            Visit Our Boutique
          </h2>

          <div className="space-y-4 text-center text-lg text-gray-700">
            <p>📍 Main Road, Guntur, Andhra Pradesh</p>
            <p>📞 +91 98765 43210</p>
            <p>📧 mahaboutique@gmail.com</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-pink-600 py-6 text-center text-white">
        <p>© 2026 Maha Boutique. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
