import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services, testimonials } from "@/data/library";
import { ArrowRight, Quote } from "lucide-react";
import * as LucideIcons from "lucide-react";

const Icon = ({ name, ...props }: { name: string } & LucideIcons.LucideProps) => {
  const LucideIcon = LucideIcons[name as keyof typeof LucideIcons] as LucideIcons.LucideIcon;
  return LucideIcon ? <LucideIcon {...props} /> : null;
};

const Index = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-lg overflow-hidden">
        <img
          src="https://picsum.photos/seed/libraryhero/1600/800"
          alt="Hounslow Library Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-primary-foreground p-4">
          <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
            Welcome to Hounslow Library
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
            A place for learning, discovery, and community connection.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Button asChild size="lg" variant="secondary">
              <Link to="/membership">Join the Library</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section>
        <h2 className="text-3xl font-bold text-center">Our Services</h2>
        <p className="text-muted-foreground text-center mt-2 mb-8">
          Discover what Hounslow Library has to offer.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service) => (
            <Card key={service.title} className="text-center">
              <CardHeader>
                <div className="mx-auto bg-secondary/20 p-4 rounded-full w-fit">
                  <Icon name={service.icon} className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="pt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <Button asChild>
            <Link to="/services">
              View All Services <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-card p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center">From Our Community</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.slice(0, 2).map((testimonial, index) => (
            <div key={index} className="bg-background p-6 rounded-lg">
              <Quote className="h-8 w-8 text-secondary" />
              <p className="mt-4 text-muted-foreground italic">"{testimonial.quote}"</p>
              <p className="mt-4 font-semibold">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
          ))}
        </div>
         <div className="text-center mt-8">
          <Button asChild variant="outline">
            <Link to="/testimonials">
              Read More Testimonials
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;