"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "./Button";

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShowBanner(false);
  };

  const declineCookies = () => {
    localStorage.setItem("cookie-consent", "declined");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-neutral-200 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-neutral-600">
          <p>
            We use cookies to improve your experience on our site. By continuing to browse, you
            agree to our use of cookies.{" "}
            <a href="/cookies" className="text-primary-600 hover:underline">
              Learn more
            </a>
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0">
          <button
            onClick={declineCookies}
            className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            Decline
          </button>
          <Button onClick={acceptCookies} variant="primary" size="sm">
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
