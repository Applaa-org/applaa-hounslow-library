import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Cookie } from "lucide-react";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie_consent", "true");
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t shadow-lg z-50 p-4">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Cookie className="h-6 w-6 text-secondary" />
          <p className="text-sm text-muted-foreground">
            We use cookies to enhance your browsing experience and analyze our traffic.
          </p>
        </div>
        <Button onClick={handleAccept} className="bg-secondary hover:bg-accent text-secondary-foreground">
          Accept Cookies
        </Button>
      </div>
    </div>
  );
};

export default CookieBanner;