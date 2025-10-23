import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/data/library";
import * as LucideIcons from "lucide-react";

const Icon = ({ name, ...props }: { name: string } & LucideIcons.LucideProps) => {
  const LucideIcon = LucideIcons[name as keyof typeof LucideIcons] as LucideIcons.LucideIcon;
  return LucideIcon ? <LucideIcon {...props} /> : null;
};

const Services = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Our Services</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          From borrowing books to accessing digital resources, we have something for everyone.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <Card key={service.title} className="flex flex-col">
            <CardHeader className="items-center text-center">
              <div className="p-4 bg-secondary/20 rounded-full">
                <Icon name={service.icon} className="h-8 w-8 text-secondary" />
              </div>
              <CardTitle className="pt-4">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center flex-grow">
              <p className="text-muted-foreground">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Services;