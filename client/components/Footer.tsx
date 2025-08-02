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
  ExternalLink,
  Calendar,
  Users,
  Building,
} from "lucide-react";

interface FooterPage {
  _id: string;
  title: string;
  slug: string;
  type: string;
  status: string;
  order?: number;
  isExternal?: boolean;
  url?: string;
  createdAt: string;
}

interface FooterLink {
  _id: string;
  title: string;
  url: string;
  section: string;
  order: number;
  isActive: boolean;
  isExternal: boolean;
}

interface FooterSettings {
  companyName: string;
  companyDescription: string;
  companyLogo: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
  };
  contactInfo: {
    phone?: string;
    email?: string;
    address?: string;
  };
  showLocations: boolean;
  locations: string[];
}

export default function Footer() {
  const [footerPages, setFooterPages] = useState<FooterPage[]>([]);
  const [footerLinks, setFooterLinks] = useState<FooterLink[]>([]);
  const [footerSettings, setFooterSettings] = useState<FooterSettings>({
    companyName: "POSTTRR",
    companyDescription: "Share your unique properties, boost your sales online and connect with verified buyers. It's a community where your control is a priority.",
    companyLogo: "P",
    socialLinks: {},
    contactInfo: {},
    showLocations: true,
    locations: ["Kolkata", "Mumbai", "Chennai", "Pune", "Delhi", "Bangalore"]
  });
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  // Initialize with fallback data
  const initializeFallbackData = () => {
    // Set fallback footer settings if nothing is loaded
    if (!footerSettings.companyName || footerSettings.companyName === "POSTTRR") {
      setFooterSettings(prev => ({
        ...prev,
        companyName: "POSTTRR",
        companyDescription: "Share your unique properties, boost your sales online and connect with verified buyers. It's a community where your comfort is a priority.",
        companyLogo: "P",
        socialLinks: {
          facebook: "https://facebook.com/posttrr",
          twitter: "https://twitter.com/posttrr",
          instagram: "https://instagram.com/posttrr",
          youtube: "https://youtube.com/posttrr"
        },
        contactInfo: {
          phone: "+91 98765 43210",
          email: "info@posttrr.com",
          address: "Mumbai, Maharashtra, India"
        },
        showLocations: true,
        locations: ["Kolkata", "Mumbai", "Delhi", "Bangalore", "Chennai", "Pune"]
      }));
    }

    // Set fallback links if none are loaded
    if (footerLinks.length === 0) {
      setFooterLinks([
        {
          _id: "fallback-1",
          title: "About Us",
          url: "/about-us",
          section: "quick_links",
          order: 1,
          isActive: true,
          isExternal: false
        },
        {
          _id: "fallback-2",
          title: "Contact Us",
          url: "/contact-us",
          section: "quick_links",
          order: 2,
          isActive: true,
          isExternal: false
        },
        {
          _id: "fallback-3",
          title: "Privacy Policy",
          url: "/privacy-policy",
          section: "legal",
          order: 1,
          isActive: true,
          isExternal: false
        },
        {
          _id: "fallback-4",
          title: "Terms & Conditions",
          url: "/terms-conditions",
          section: "legal",
          order: 2,
          isActive: true,
          isExternal: false
        }
      ]);
    }
  };

  useEffect(() => {
    // Initialize fallback data first
    initializeFallbackData();

    // Then try to fetch real data
    fetchFooterData();

    // Auto-refresh footer data every 10 minutes to pick up admin changes (reduced frequency)
    const interval = setInterval(() => {
      // Only auto-refresh if online and document is visible
      if (navigator.onLine && !document.hidden) {
        fetchFooterData();
      }
    }, 10 * 60 * 1000); // 10 minutes

    // Listen for custom refresh events from admin panel
    const handleFooterRefresh = () => {
      console.log("🔄 Footer refresh triggered by admin");
      fetchFooterData();
    };

    // Listen for online/offline events
    const handleOnline = () => {
      console.log("🌐 Connection restored, refreshing footer data");
      fetchFooterData();
    };

    const handleOffline = () => {
      console.log("📴 Connection lost, footer will use cached data");
    };

    // Listen for visibility change to refresh when page becomes visible
    const handleVisibilityChange = () => {
      if (!document.hidden && navigator.onLine) {
        console.log("👁️ Page became visible, refreshing footer data");
        fetchFooterData();
      }
    };

    window.addEventListener('footerRefresh', handleFooterRefresh);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('footerRefresh', handleFooterRefresh);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const fetchFooterData = async () => {
    let fetchAttempts = 0;
    const maxRetries = 2;
    const retryDelay = 1000; // 1 second

    const attemptFetch = async (): Promise<void> => {
      try {
        setLoading(true);
        console.log(`🔄 Starting footer data fetch... (attempt ${fetchAttempts + 1})`);

        // Check if we're online
        if (!navigator.onLine) {
          console.warn("❌ No internet connection, using cached data");
          setLoading(false);
          return;
        }

        // Fetch footer pages from admin-created content with timeout
        try {
          console.log("📄 Fetching footer pages...");
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

          const pagesResponse = await fetch("/api/content/pages", {
            signal: controller.signal,
            headers: {
              'Cache-Control': 'no-cache',
              'Pragma': 'no-cache'
            }
          });
          clearTimeout(timeoutId);

          console.log(`📄 Pages response status: ${pagesResponse.status}`);

          if (pagesResponse.ok) {
            const pagesData = await pagesResponse.json();
            console.log("📄 Pages data:", pagesData);
            if (pagesData.success) {
              setFooterPages(pagesData.data || []);
              console.log(`✅ Loaded ${pagesData.data?.length || 0} footer pages`);
            }
          } else {
            console.warn("Could not fetch footer pages:", pagesResponse.status);
          }
        } catch (error) {
          if (error.name === 'AbortError') {
            console.warn("⏱️ Footer pages fetch timeout");
          } else {
            console.warn("❌ Error fetching footer pages:", error);
          }
        }

        // Fetch custom footer links with timeout
        try {
          console.log("🔗 Fetching footer links...");
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 10000);

          const linksResponse = await fetch("/api/footer/links", {
            signal: controller.signal,
            headers: {
              'Cache-Control': 'no-cache',
              'Pragma': 'no-cache'
            }
          });
          clearTimeout(timeoutId);

          console.log(`🔗 Links response status: ${linksResponse.status}`);

          if (linksResponse.ok) {
            const linksData = await linksResponse.json();
            console.log("🔗 Links data:", linksData);
            if (linksData.success) {
              setFooterLinks(linksData.data || []);
              console.log(`✅ Loaded ${linksData.data?.length || 0} footer links`);
            } else {
              console.warn("Footer links API returned unsuccessful response:", linksData);
            }
          } else {
            console.warn(`Footer links API returned ${linksResponse.status}`);
          }
        } catch (error) {
          if (error.name === 'AbortError') {
            console.warn("⏱️ Footer links fetch timeout");
          } else {
            console.warn("❌ Footer links API error:", error);
          }
        }

        // Fetch footer settings with timeout
        try {
          console.log("⚙️ Fetching footer settings...");
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 10000);

          const settingsResponse = await fetch("/api/footer/settings", {
            signal: controller.signal,
            headers: {
              'Cache-Control': 'no-cache',
              'Pragma': 'no-cache'
            }
          });
          clearTimeout(timeoutId);

          console.log(`⚙️ Settings response status: ${settingsResponse.status}`);

          if (settingsResponse.ok) {
            const settingsData = await settingsResponse.json();
            console.log("⚙️ Settings data:", settingsData);
            if (settingsData.success) {
              setFooterSettings(prev => ({ ...prev, ...settingsData.data }));
              setLastUpdated(settingsData.data.updatedAt || new Date().toISOString());
              console.log("✅ Footer settings loaded successfully");
            } else {
              console.warn("Footer settings API returned unsuccessful response:", settingsData);
            }
          } else {
            console.warn(`Footer settings API returned ${settingsResponse.status}`);
          }
        } catch (error) {
          if (error.name === 'AbortError') {
            console.warn("⏱️ Footer settings fetch timeout");
          } else {
            console.warn("❌ Footer settings API error:", error);
          }
        }

        console.log("🏁 Footer data fetch completed");
      } catch (error) {
        console.error(`❌ Error fetching footer data (attempt ${fetchAttempts + 1}):`, error);

        // Retry logic
        if (fetchAttempts < maxRetries && error.name !== 'AbortError') {
          fetchAttempts++;
          console.log(`🔁 Retrying in ${retryDelay}ms... (attempt ${fetchAttempts + 1}/${maxRetries + 1})`);
          setTimeout(() => attemptFetch(), retryDelay);
          return;
        } else {
          console.error("❌ Max retries reached or fetch aborted, using fallback data");
        }
      } finally {
        setLoading(false);
      }
    };

    await attemptFetch();
  };

  // Organize pages by type
  const getPagesByType = (type: string) => {
    return footerPages.filter(page => page.type === type).sort((a, b) => (a.order || 0) - (b.order || 0));
  };

  const getLinksBySection = (section: string) => {
    return footerLinks.filter(link => link.section === section && link.isActive).sort((a, b) => a.order - b.order);
  };

  // Get quick links (policies, terms, etc.)
  const quickLinks = getPagesByType('policy').concat(getPagesByType('page')).slice(0, 6);
  
  // Get legal pages
  const legalPages = getPagesByType('terms').concat(getPagesByType('faq')).slice(0, 6);

  if (loading) {
    return (
      <footer className="bg-gradient-to-r from-[#C70000] to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="animate-pulse">Loading footer...</div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-gradient-to-r from-[#C70000] to-red-700 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-12 gap-4 h-full">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="bg-white rounded-full w-2 h-2 animate-pulse" style={{
              animationDelay: `${i * 0.1}s`,
              animationDuration: '3s'
            }}></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                <span className="text-[#C70000] font-bold text-xl">{footerSettings.companyLogo}</span>
              </div>
              <h3 className="text-2xl font-bold">{footerSettings.companyName}</h3>
            </div>
            
            <p className="text-red-100 text-sm leading-relaxed">
              {footerSettings.companyDescription}
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {footerSettings.socialLinks?.facebook && (
                <a 
                  href={footerSettings.socialLinks.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              )}
              {footerSettings.socialLinks?.twitter && (
                <a 
                  href={footerSettings.socialLinks.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              )}
              {footerSettings.socialLinks?.instagram && (
                <a 
                  href={footerSettings.socialLinks.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {footerSettings.socialLinks?.youtube && (
                <a 
                  href={footerSettings.socialLinks.youtube} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              )}
            </div>

            {/* Contact Info */}
            {(footerSettings.contactInfo?.phone || footerSettings.contactInfo?.email) && (
              <div className="space-y-2 text-sm">
                {footerSettings.contactInfo?.phone && (
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>{footerSettings.contactInfo.phone}</span>
                  </div>
                )}
                {footerSettings.contactInfo?.email && (
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <span>{footerSettings.contactInfo.email}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Popular Locations */}
          {footerSettings.showLocations && footerSettings.locations && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <h3 className="text-lg font-semibold">POPULAR LOCATIONS</h3>
              </div>
              <ul className="space-y-3">
                {footerSettings.locations?.map((location) => (
                  <li key={location}>
                    <Link 
                      to={`/properties?location=${location.toLowerCase()}`}
                      className="text-red-100 hover:text-white transition-all duration-300 text-sm flex items-center space-x-2 group"
                    >
                      <span className="w-2 h-2 bg-red-300 rounded-full group-hover:bg-white transition-colors"></span>
                      <span>{location}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick Links - Admin Created Pages */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building className="h-5 w-5" />
              <h3 className="text-lg font-semibold">QUICK LINKS</h3>
            </div>
            <ul className="space-y-3">
              {/* Dynamic footer links from admin panel */}
              {getLinksBySection('quick_links').map((link) => (
                <li key={link._id}>
                  <Link
                    to={link.url}
                    className="text-red-100 hover:text-white transition-all duration-300 text-sm flex items-center space-x-2 group"
                    target={link.isExternal ? "_blank" : "_self"}
                    rel={link.isExternal ? "noopener noreferrer" : ""}
                  >
                    <span className="w-2 h-2 bg-red-300 rounded-full group-hover:bg-white transition-colors"></span>
                    <span>{link.title}</span>
                    {link.isExternal && <ExternalLink className="h-3 w-3" />}
                  </Link>
                </li>
              ))}

              {/* Dynamic admin-created pages */}
              {quickLinks.map((page) => (
                <li key={page._id}>
                  <Link
                    to={page.url || `/${page.slug}`}
                    className="text-red-100 hover:text-white transition-all duration-300 text-sm flex items-center space-x-2 group"
                    target={page.isExternal ? "_blank" : "_self"}
                    rel={page.isExternal ? "noopener noreferrer" : ""}
                  >
                    <span className="w-2 h-2 bg-red-300 rounded-full group-hover:bg-white transition-colors"></span>
                    <span>{page.title}</span>
                    {page.isExternal && <ExternalLink className="h-3 w-3" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <h3 className="text-lg font-semibold">LEGAL & SUPPORT</h3>
            </div>
            <ul className="space-y-3">
              {/* Dynamic legal links from admin panel */}
              {getLinksBySection('legal').map((link) => (
                <li key={link._id}>
                  <Link
                    to={link.url}
                    className="text-red-100 hover:text-white transition-all duration-300 text-sm flex items-center space-x-2 group"
                    target={link.isExternal ? "_blank" : "_self"}
                    rel={link.isExternal ? "noopener noreferrer" : ""}
                  >
                    <span className="w-2 h-2 bg-red-300 rounded-full group-hover:bg-white transition-colors"></span>
                    <span>{link.title}</span>
                    {link.isExternal && <ExternalLink className="h-3 w-3" />}
                  </Link>
                </li>
              ))}

              {/* Dynamic legal pages from admin */}
              {legalPages.map((page) => (
                <li key={page._id}>
                  <Link
                    to={page.url || `/${page.slug}`}
                    className="text-red-100 hover:text-white transition-all duration-300 text-sm flex items-center space-x-2 group"
                    target={page.isExternal ? "_blank" : "_self"}
                    rel={page.isExternal ? "noopener noreferrer" : ""}
                  >
                    <span className="w-2 h-2 bg-red-300 rounded-full group-hover:bg-white transition-colors"></span>
                    <span>{page.title}</span>
                    {page.isExternal && <ExternalLink className="h-3 w-3" />}
                  </Link>
                </li>
              ))}

              {/* Additional footer pages */}
              {footerPages.filter(page => !quickLinks.includes(page) && !legalPages.includes(page)).slice(0, 3).map((page) => (
                <li key={page._id}>
                  <Link
                    to={page.url || `/${page.slug}`}
                    className="text-red-100 hover:text-white transition-all duration-300 text-sm flex items-center space-x-2 group"
                    target={page.isExternal ? "_blank" : "_self"}
                    rel={page.isExternal ? "noopener noreferrer" : ""}
                  >
                    <span className="w-2 h-2 bg-red-300 rounded-full group-hover:bg-white transition-colors"></span>
                    <span>{page.title}</span>
                    {page.isExternal && <ExternalLink className="h-3 w-3" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-red-400/30">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-red-100 flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>All rights reserved © 2006-{new Date().getFullYear()} {footerSettings.companyName}</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <Link 
                to="/sitemap" 
                className="text-red-100 hover:text-white transition-colors"
              >
                Sitemap
              </Link>
              <Link 
                to="/help" 
                className="text-red-100 hover:text-white transition-colors"
              >
                Help Center
              </Link>
              <span className="text-red-200">
                {footerPages.length > 0 && `${footerPages.length} pages available`}
              </span>
            </div>
          </div>

          {/* Admin Info (visible to admins) */}
          <div className="mt-4 text-center">
            <p className="text-xs text-red-200/70">
              Footer content managed dynamically • Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleString() : new Date().toLocaleDateString()}
            </p>
            {/* Debug info - remove in production */}
            <div className="text-xs text-red-200/50 mt-2 space-y-2">
              <div>
                Debug: Links: {footerLinks.length} | Pages: {footerPages.length} |
                Company: {footerSettings.companyName || 'Not loaded'} | Social: {Object.keys(footerSettings.socialLinks || {}).length}
              </div>
              <div>
                Status: {navigator.onLine ? '🌐 Online' : '📴 Offline'} |
                Page: {document.hidden ? '👁️‍🗨️ Hidden' : '👁️ Visible'} |
                Updated: {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : 'Never'}
              </div>
              <button
                onClick={() => {
                  console.log("🔄 Manual footer refresh triggered");
                  fetchFooterData();
                }}
                className="bg-red-600 hover:bg-red-700 text-white text-xs px-2 py-1 rounded"
                disabled={!navigator.onLine}
              >
                {navigator.onLine ? 'Force Refresh Footer' : 'Offline - Can\'t Refresh'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
