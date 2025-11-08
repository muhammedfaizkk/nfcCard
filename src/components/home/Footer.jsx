import React from "react";
import { Zap, Facebook, Instagram, Twitter, Linkedin, MessageCircle } from "lucide-react";


export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-yellow-500/10 py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                ZEEQR
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Elevate your brand with ZEEQR NFC & QR Products
            </p>
            <div className="flex gap-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                alt="App Store"
                className="h-10"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-10"
              />
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold mb-4">Products</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Business Card</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Review Card</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Figital Bands</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Digital Business Card</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Digital Resume</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Shop</a></li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3 mb-6">
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Help</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Contact Us</a></li>
            </ul>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-yellow-500/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 ZEEQR. All Rights Reserved</p>
          
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-zinc-900 border border-yellow-500/20 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:border-yellow-400 transition-all duration-300 group">
              <Facebook className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
            </a>
            <a href="#" className="w-10 h-10 bg-zinc-900 border border-yellow-500/20 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:border-yellow-400 transition-all duration-300 group">
              <Instagram className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
            </a>
            <a href="#" className="w-10 h-10 bg-zinc-900 border border-yellow-500/20 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:border-yellow-400 transition-all duration-300 group">
              <Twitter className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
            </a>
            <a href="#" className="w-10 h-10 bg-zinc-900 border border-yellow-500/20 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:border-yellow-400 transition-all duration-300 group">
              <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
            </a>
            <a href="#" className="w-10 h-10 bg-zinc-900 border border-yellow-500/20 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:border-yellow-400 transition-all duration-300 group">
              <MessageCircle className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}