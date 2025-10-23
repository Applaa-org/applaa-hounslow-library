import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, BookHeart } from "lucide-react";

const About = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">About Hounslow Library</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Your dedicated space for knowledge, growth, and community engagement since 1952.
        </p>
      </div>

      <div className="relative rounded-lg overflow-hidden h-96">
        <img
          src="https://picsum.photos/seed/libraryabout/1200/600"
          alt="Historic photo of Hounslow Library"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold">Our History</h2>
          <p className="mt-4 text-muted-foreground">
            Founded in 1952, Hounslow Library began as a small collection of books in the old town hall. Driven by a passion for literacy and community, it quickly grew into a beloved local institution. After moving to our current, purpose-built location in 1985, we have continued to expand our services, embracing new technologies while honouring our rich history.
          </p>
          <p className="mt-4 text-muted-foreground">
            Today, we stand as a modern hub for learning and connection, serving thousands of residents every year and adapting to the ever-changing needs of Hounslow.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4">
            <img src="https://picsum.photos/seed/libretro1/600/400" alt="Library event in the 90s" className="rounded-lg shadow-md" />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 text-center">
        <Card>
          <CardHeader>
            <div className="mx-auto bg-secondary/20 p-4 rounded-full w-fit">
              <Target className="h-8 w-8 text-secondary" />
            </div>
            <CardTitle className="pt-4">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To provide free and equal access to information, inspire a lifelong love of reading, and strengthen our community by connecting people and ideas.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="mx-auto bg-secondary/20 p-4 rounded-full w-fit">
              <BookHeart className="h-8 w-8 text-secondary" />
            </div>
            <CardTitle className="pt-4">Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To be an inclusive, innovative, and indispensable community resource that empowers every individual to learn, create, and connect.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="mx-auto bg-secondary/20 p-4 rounded-full w-fit">
              <Users className="h-8 w-8 text-secondary" />
            </div>
            <CardTitle className="pt-4">Community Role</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              We are more than just books. We are a safe space, a meeting place, a classroom, and a gateway to new opportunities for everyone in Hounslow.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default About;