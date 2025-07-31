import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";

interface FooterPage {
  _id: string;
  title: string;
  slug: string;
  type: string;
  status: string;
}

export default function Footer() {
  const [footerPages, setFooterPages] = useState<FooterPage[]>([]);

  useEffect(() => {
    fetchFooterPages();
  }, []);

  const fetchFooterPages = async () => {
    try {
      const response = await fetch("/api/content/pages");
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setFooterPages(data.data);
        }
      }
    } catch (error) {
      console.error("Error fetching footer pages:", error);
    }
  };

  // Get pages by type for organizing footer sections
  const getPagesByType = (type: string) => {
    return footerPages.filter(page => page.type === type);
  };

  const allPages = footerPages.filter(page => page.status === 'published');

  return (
    <footer className="bg-[#1e40af] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-[#1e40af] font-bold text-lg">P</span>
              </div>
              <h3 className="text-xl font-bold">POSTTRR</h3>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Share your unique properties, boost your sales online and connect with verified buyers. It's a community where you control is a priority.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Popular Locations */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">POPULAR LOCATIONS</h3>
            <ul className="space-y-2">
              {[
                "Kolkata",
                "Mumbai", 
                "Chennai",
                "Pune"
              ].map((location) => (
                <li key={location}>
                  <Link 
                    to={`/properties?location=${location.toLowerCase()}`}
                    className="text-blue-100 hover:text-white transition-colors text-sm"
                  >
                    {location}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/about-us" 
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact-us" 
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/subscription" 
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  Subscription
                </Link>
              </li>
              <li>
                <Link 
                  to="/blog" 
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  Our Blog
                </Link>
              </li>
              <li>
                <Link 
                  to="/faq" 
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Pages */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Posttrr</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/blog" 
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  to="/help" 
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  Help
                </Link>
              </li>
              <li>
                <Link 
                  to="/sitemap" 
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  Sitemap
                </Link>
              </li>
              {/* Dynamic CMS Pages */}
              {allPages.map((page) => (
                <li key={page._id}>
                  <Link 
                    to={`/${page.slug}`}
                    className="text-blue-100 hover:text-white transition-colors text-sm"
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-blue-400/30">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-blue-100">
              All rights reserved © 2006-2025 Posttrr
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link 
                to="/privacy-policy" 
                className="text-sm text-blue-100 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms-conditions" 
                className="text-sm text-blue-100 hover:text-white transition-colors"
              >
                Terms
              </Link>
              <Link 
                to="/refund-policy" 
                className="text-sm text-blue-100 hover:text-white transition-colors"
              >
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
