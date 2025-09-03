function Footer() {
  return (
    <footer className="mt-16 bg-gray-50 border-t pt-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        <div className="text-gray-500 text-sm md:text-base">
          © 2025 MyShop. All rights reserved.
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h3 className="text-gray-400 font-semibold mb-2">Info</h3>
            <ul className="space-y-1 text-gray-500 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  For Brands
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-400 font-semibold mb-2">Social</h3>
            <ul className="space-y-1 text-gray-500 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-400 font-semibold mb-2">Legal</h3>
            <ul className="space-y-1 text-gray-500 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
