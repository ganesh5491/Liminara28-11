import { Link, useLocation } from "react-router-dom";
import { Heart, ShoppingCart, User, Menu, X, LogIn, LogOut } from "lucide-react";
import { useState } from "react";
// import { useAuth0 } from "@auth0/auth0-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Navigation({
  onCartClick = () => { },
  onWishlistClick = () => { },
  cartCount = 0,
  wishlistCount = 0,
}) {
  // Use custom AuthContext instead of Auth0 directly
  const { user, loading: authLoading, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {
      console.error("Logout error:", e);
    }
    logout();
    window.location.href = "/";
  };

  const location = useLocation();
  const [open, setOpen] = useState(false);

  const navLinks = [
    // { href: "/", label: "Home" },
    // { href: "/liminara", label: "liminara" },
    { href: "/products", label: "Products" },
    // { href: "/pharma", label: "Pharma" },
    { href: "/#cosmetics-section", label: "Cosmetics", isInternal: true },
    { href: "/#collection-section", label: "Collection", isInternal: true },
    // { href: "/about-liminara", label: "About" },
    // { href: "/contact-liminara", label: "Contact" },
  ];

  // Handle internal navigation to sections
  const handleNavClick = (e: React.MouseEvent, item: any) => {
    if (item.isInternal && location.pathname === '/') {
      e.preventDefault();
      const sectionId = item.href.replace('/#', '');
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <img src="/indosaga-logo.jpg" alt="Logo" className="w-10 h-10 rounded-full" />
          <span className="font-bold text-lg text-primary">Liminara</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className={`font-medium transition cursor-pointer ${location.pathname === item.href ? "text-primary" : "text-gray-700 hover:text-primary"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* DESKTOP ACTION BUTTONS */}
        <div className="hidden md:flex items-center gap-4">

          {/* Wishlist */}
          <button onClick={onWishlistClick} className="relative">
            <Heart className="w-6 h-6 text-gray-700 hover:text-primary" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-xs flex justify-center items-center rounded-full">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart */}
          <button onClick={onCartClick} className="relative">
            <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-primary" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-xs flex justify-center items-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {/* Authentication */}
          {!authLoading && (
            user ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="cursor-pointer">
                  <User className="w-6 h-6 text-gray-700 hover:text-primary" />
                </Link>
                <button onClick={handleLogout}>
                  <LogOut className="w-6 h-6 text-red-600 hover:text-red-700" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="cursor-pointer">
                <LogIn className="w-6 h-6 text-gray-700 hover:text-primary" />
              </Link>
            )
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE NAVIGATION PANEL */}
      {open && (
        <div className="md:hidden bg-white border-t py-3 animate-in fade-in duration-200">
          <div className="flex flex-col gap-3 px-4">

            {navLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`py-2 font-medium cursor-pointer block ${location.pathname === item.href ? "text-primary" : "text-gray-700"
                  }`}
                onClick={(e) => {
                  handleNavClick(e, item);
                  setOpen(false);
                }}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile Actions */}
            <div className="flex items-center gap-6 justify-center pt-3 border-t">

              <button onClick={onWishlistClick} className="relative">
                <Heart className="w-6 h-6 text-gray-700" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-xs rounded-full flex justify-center items-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button onClick={onCartClick} className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-xs rounded-full flex justify-center items-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {!authLoading && (
                user ? (
                  <>
                    <Link to="/profile" className="cursor-pointer">
                      <User className="w-6 h-6 text-gray-700" />
                    </Link>
                    <button onClick={handleLogout}>
                      <LogOut className="w-6 h-6 text-red-600" />
                    </button>
                  </>
                ) : (
                  <Link to="/login" className="cursor-pointer">
                    <LogIn className="w-6 h-6 text-gray-700" />
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
