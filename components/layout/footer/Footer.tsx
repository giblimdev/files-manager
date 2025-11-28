import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} ProjectFlow. Construit avec Next.js 15
        </div>
      </div>
    </footer>
  );
}
