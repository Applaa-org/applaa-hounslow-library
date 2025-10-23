import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/library";
import { Quote } from "lucide-react";

const Testimonials = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">What Our Members Say</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Feedback from our valued community members.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="flex flex-col">
            <CardContent className="p-6 flex-grow flex flex-col">
              <Quote className="h-8 w-8 text-secondary" />
              <p className="mt-4 text-muted-foreground italic flex-grow">
                "{testimonial.quote}"
              </p>
              <div className="mt-6">
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;