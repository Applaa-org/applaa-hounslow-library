import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { openingHours } from "@/data/library";
import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

const OpeningHoursStatus = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [nextOpening, setNextOpening] = useState("");

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const dayOfWeek = now.toLocaleString('en-GB', { weekday: 'long' });
      const currentTime = now.getHours() * 60 + now.getMinutes();

      const hours = openingHours[dayOfWeek as keyof typeof openingHours];
      if (hours === "Closed") {
        setIsOpen(false);
      } else {
        const [start, end] = hours.split(" - ");
        
        const parseTime = (timeStr: string) => {
          const [time, modifier] = timeStr.split(" ");
          let [hours, minutes] = time.split(":").map(Number);
          if (modifier === "PM" && hours < 12) hours += 12;
          if (modifier === "AM" && hours === 12) hours = 0;
          return hours * 60 + minutes;
        };

        const startTime = parseTime(start);
        const endTime = parseTime(end);

        if (currentTime >= startTime && currentTime < endTime) {
          setIsOpen(true);
        } else {
          setIsOpen(false);
        }
      }
    };
    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center space-x-2">
      <span className={`h-3 w-3 rounded-full ${isOpen ? 'bg-green-500' : 'bg-red-500'}`}></span>
      <span>{isOpen ? "Open Now" : "Closed"}</span>
    </div>
  );
};

const Contact = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Get In Touch</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          We'd love to hear from you. Visit us, give us a call, or send an email.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Info & Hours */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-4 mt-1 flex-shrink-0 text-secondary" />
                <span>123 Library Lane, Hounslow, TW3 1ES, UK</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-4 text-secondary" />
                <span>(020) 1234 5678</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-4 text-secondary" />
                <span>hello@hounslowlibrary.co.uk</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Opening Hours</span>
                <OpeningHoursStatus />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                {Object.entries(openingHours).map(([day, hours]) => (
                  <li key={day} className="flex justify-between">
                    <span>{day}</span>
                    <span>{hours}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        <div>
          <div className="aspect-w-1 aspect-h-1 md:aspect-h-full h-full rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2485.810830166197!2d-0.3699296842318653!3d51.4614899796276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760cf568c7f035%3A0x261217f733189a35!2sHounslow%20Library!5e0!3m2!1sen!2suk!4v1678886400000!5m2!1sen!2suk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hounslow Library Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;