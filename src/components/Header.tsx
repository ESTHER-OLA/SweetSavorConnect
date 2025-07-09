"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b-2 border-ssc-orange">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/ssc-logo.jpg"
              alt="SSC Logo"
              width={50}
              height={50}
              className="rounded-full"
            />
            <div>
              <span className="text-2xl font-bold ssc-purple">
                Sweet Savour Connect
              </span>
              <p className="text-sm ssc-orange font-medium">
                Raising Earthly Relevant Men
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
            >
              About
            </Link>
            <Link
              href="/events"
              className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
            >
              Events
            </Link>
            <Link
              href="/quotes"
              className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
            >
              Quotes
            </Link>
            <Link
              href="/team"
              className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
            >
              Our Team
            </Link>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/contact">
              <Button className="bg-ssc-purple hover:bg-ssc-purple/90 text-white">
              Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 ssc-purple" />
            ) : (
              <Menu className="h-6 w-6 ssc-purple" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
              >
                About
              </Link>
              <Link
                href="/events"
                className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
              >
                Events
              </Link>
              <Link
                href="/quotes"
                className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
              >
                Quotes
              </Link>
              <Link
                href="/team"
                className="text-gray-700 hover:text-ssc-orange transition-colors font-medium"
              >
                Our Team
              </Link>
              <Link href="/contact">
                <Button className="bg-ssc-purple hover:bg-ssc-purple/90 text-white w-full">
                  Contact Us
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
