import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold">P</span>
            </div>
            <span className="text-xl font-bold text-gray-900">ProjectFlow</span>
          </div>
          <nav className="flex space-x-6">
            <Link
              href="#"
              className="text-gray-600 hover:text-gray-900 text-sm"
            >
              Documentation
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-gray-900 text-sm"
            >
              Support
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
