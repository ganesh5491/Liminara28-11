
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { useAuthSync } from "@/hooks/use-auth-sync";
import AuthRedirectHandler from "@/components/auth-redirect-handler";

import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import CartModal from "@/components/cart-modal";
import WishlistModal from "@/components/wishlist-modal";
import FloatingChat from "@/components/FloatingChat";
import ScrollToTop from "@/components/scroll-to-top";
import RouteScrollToTop from "@/components/route-scroll-to-top";

// Pages
import Home from "@/pages/home";
import Products from "@/pages/products";
import ProductDetail from "@/pages/product-detail";
import Cart from "@/pages/cart";
import Wishlist from "@/pages/wishlist";
import Profile from "@/pages/profile";
// import About from "@/pages/about";
import Contact from "@/pages/contact";
import Deals from "@/pages/deals";
import Login from "@/pages/login";
import Callback from "@/pages/callback";
import NotFound from "@/pages/not-found";
import AddressPage from "@/pages/address";
import PaymentPage from "@/pages/payment";
import CODPaymentPage from "@/pages/payment-cod";
import PaymentSuccessPage from "@/pages/payment-success";
import OrderSuccessPage from "@/pages/order-success";
import OrderCancelledPage from "@/pages/order-cancelled";
import CheckoutPage from "@/pages/checkout";

// Liminara Pages
import LiminaraHome from "@/pages/liminara-home";
import PharmaProducts from "@/pages/pharma-products";
import CosmeticsProducts from "@/pages/cosmetics-products";
import ProductDetailLiminara from "@/pages/product-detail-liminara";
import AboutLiminara from "@/pages/about-liminara";
import B2BPage from "@/pages/b2b";
import CertificationsPage from "@/pages/certifications";
import ManufacturingPage from "@/pages/manufacturing";
import ContactLiminara from "@/pages/contact-liminara";

// Legal Pages
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsConditions from "@/pages/terms-conditions";
import ProductSafety from "@/pages/product-safety";

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Sync Auth0 user with server session when available
  // useAuthSync(); // Disabling this as we are moving to OTP auth

  return (
    <div className="min-h-screen bg-warmWhite">
      <Navigation
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<Profile />} />
          {/* <Route path="about" element={<About />} /> */}
          <Route path="contact" element={<Contact />} />
          <Route path="deals" element={<Deals />} />

          {/* Liminara Routes */}
          <Route path="liminara" element={<LiminaraHome />} />
          <Route path="pharma" element={<PharmaProducts />} />
          <Route path="cosmetics" element={<CosmeticsProducts />} />
          <Route path="product-liminara/:id" element={<ProductDetailLiminara />} />
          <Route path="about-liminara" element={<AboutLiminara />} />
          <Route path="b2b" element={<B2BPage />} />
          <Route path="certifications" element={<CertificationsPage />} />
          <Route path="manufacturing" element={<ManufacturingPage />} />
          <Route path="contact-liminara" element={<ContactLiminara />} />

          {/* Auth Routes */}
          <Route path="auth" element={<Login />} />
          <Route path="login" element={<Login />} /> {/* Keep login for backward compatibility */}
          <Route path="callback" element={<Callback />} />

          {/* Checkout Flow Routes */}
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="address" element={<AddressPage />} />
          <Route path="payment" element={<PaymentPage />} />
          <Route path="payment/cod" element={<CODPaymentPage />} />
          <Route path="payment/success" element={<PaymentSuccessPage />} />
          <Route path="order-success" element={<OrderSuccessPage />} />
          <Route path="order-cancelled" element={<OrderCancelledPage />} />

          {/* Legal Routes */}
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-conditions" element={<TermsConditions />} />
          <Route path="product-safety" element={<ProductSafety />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Modals */}
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistModal isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />

      {/* Floating Chat Icon */}
      <FloatingChat />

      {/* Helpers */}
      <ScrollToTop />
      <RouteScrollToTop />
      <AuthRedirectHandler />
      <Toaster />

      {/* Footer */}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </Router>
  );
}

export default App;


