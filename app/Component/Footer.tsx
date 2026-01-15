export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-amber-500">SchoolSys</h2>
          <p className="mt-4 text-gray-400 text-sm">
            Simplifying school management with digital solutions for students, teachers, and parents.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#features" className="hover:text-amber-500 transition">Features</a></li>
            <li><a href="#admission" className="hover:text-amber-500 transition">Admission</a></li>
            <li><a href="#why-choose-us" className="hover:text-amber-500 transition">Why Choose Us</a></li>
            <li><a href="#stats" className="hover:text-amber-500 transition">Stats</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <p className="text-gray-400 text-sm">123 School Street, Gulshan, Karachi</p>
          <p className="mt-2 text-gray-400 text-sm">Email: info@schoolsys.com</p>
          <p className="mt-1 text-gray-400 text-sm">Phone: +92 300 1234567</p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-amber-500 transition">Facebook</a>
            <a href="#" className="hover:text-amber-500 transition">Twitter</a>
            <a href="#" className="hover:text-amber-500 transition">LinkedIn</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} HAMZA. All rights reserved.
      </div>
    </footer>
  );
}
