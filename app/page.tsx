export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800">
        <h1 className="text-2xl font-bold">Decentral</h1>
        <div className="space-x-6">
          
          <a href="/dashboard" className="hover:text-gray-300 transition-colors">
            Dashboard
          </a>
          <a href="/login" className="hover:text-gray-300 transition-colors">Login</a>
          <a
            href="/signup"
            className="bg-white text-black px-4 py-2 rounded-md font-semibold hover:bg-gray-200 transition-all"
          >
            Sign Up
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-grow text-center px-6 py-16">
        <h2 className="text-5xl font-extrabold mb-6">Own Your Data, Forever</h2>
        <p className="text-lg text-gray-400 max-w-2xl mb-10">
          Decentral is a decentralized cloud platform built for privacy, permanence, and freedom.  
          No corporations. No hidden tracking. Just secure and transparent storage powered by blockchain technology.
        </p>
        <a
          href="/signup"
          className="bg-white text-black px-8 py-3 rounded-md font-semibold text-lg hover:bg-gray-200 transition-all"
        >
          Get Started
        </a>
      </section>

      {/* Why Use It Section */}
      <section className="bg-gray-900 px-8 py-20 text-center">
        <h3 className="text-3xl font-bold mb-6">Why Choose Decentral?</h3>
        <div className="max-w-4xl mx-auto text-gray-400 text-lg leading-relaxed">
          <p className="mb-4">
            Centralized cloud providers can lose your files, restrict access, or even mine your data.
            With Decentral, your storage is distributed across independent nodes — encrypted, immutable, and fully owned by you.
          </p>
          <p>
            Whether you’re an individual securing personal memories or a business managing critical assets,
            Decentral ensures that your data remains accessible, untampered, and unstoppable.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-gray-500">
        © {new Date().getFullYear()} Decentral. Built for the future of the web.
      </footer>
    </main>
  );
}