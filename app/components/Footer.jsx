import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#F0F0F0] w-full mt-28 md:mt-32 pb-12 px-4 sm:px-8 lg:px-16">
      {/* Newsletter Box */}
      <div className="max-w-7xl mx-auto bg-black text-white rounded-2xl px-6 py-8 md:px-14 md:py-10 -translate-y-1/2 flex flex-col lg:flex-row justify-between items-center gap-6">
        <h2 className="font-extrabold text-2xl sm:text-3xl lg:text-4xl max-w-lg text-center lg:text-left leading-tight">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>

        <div className="flex flex-col gap-y-3 w-full sm:w-80">
          <div className="bg-white text-gray-900 h-11 w-full rounded-full flex items-center px-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full h-full bg-transparent outline-none text-sm text-gray-900 placeholder:text-gray-500"
            />
          </div>
          <button className="bg-white text-gray-900 font-medium text-sm h-11 w-full rounded-full hover:bg-gray-200 transition cursor-pointer">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto -mt-12 md:-mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Brand Info */}
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Link href="/" className="font-extrabold mb-4 text-3xl inline-block">
            SHOP.CO
          </Link>
          <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
            We have clothes that suit your style and which you’re proud to wear.
            From women to men.
          </p>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-medium tracking-wider text-sm mb-4">COMPANY</h4>
          <ul className="text-gray-600 text-sm flex flex-col gap-y-3">
            <li>
              <Link href="/about" className="hover:text-black transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/features" className="hover:text-black transition">
                Features
              </Link>
            </li>
            <li>
              <Link href="/works" className="hover:text-black transition">
                Works
              </Link>
            </li>
            <li>
              <Link href="/career" className="hover:text-black transition">
                Career
              </Link>
            </li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="font-medium tracking-wider text-sm mb-4">HELP</h4>
          <ul className="text-gray-600 text-sm flex flex-col gap-y-3">
            <li>
              <Link href="/support" className="hover:text-black transition">
                Customer Support
              </Link>
            </li>
            <li>
              <Link href="/delivery-details" className="hover:text-black transition">
                Delivery Details
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-black transition">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-black transition">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* FAQ */}
        <div>
          <h4 className="font-medium tracking-wider text-sm mb-4">FAQ</h4>
          <ul className="text-gray-600 text-sm flex flex-col gap-y-3">
            <li>
              <Link href="/account" className="hover:text-black transition">
                Account
              </Link>
            </li>
            <li>
              <Link href="/manage-deliveries" className="hover:text-black transition">
                Manage Deliveries
              </Link>
            </li>
            <li>
              <Link href="/orders" className="hover:text-black transition">
                Orders
              </Link>
            </li>
            <li>
              <Link href="/payments" className="hover:text-black transition">
                Payments
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-medium tracking-wider text-sm mb-4">RESOURCES</h4>
          <ul className="text-gray-600 text-sm flex flex-col gap-y-3">
            <li>
              <Link href="/ebooks" className="hover:text-black transition">
                Free eBooks
              </Link>
            </li>
            <li>
              <Link href="/tutorials" className="hover:text-black transition">
                Development Tutorial
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-black transition">
                How to - Blog
              </Link>
            </li>
            <li>
              <Link href="/youtube-playlist" className="hover:text-black transition">
                Youtube Playlist
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-300 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-600">
        <p>Shop.co © 2000-2026, All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;