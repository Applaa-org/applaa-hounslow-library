import { galleryImages } from "@/data/library";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

const Gallery = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Gallery</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          A glimpse into our vibrant community space.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryImages.map((image) => (
          <Dialog key={image.id}>
            <DialogTrigger asChild>
              <div className="group aspect-w-1 aspect-h-1 cursor-pointer overflow-hidden rounded-lg">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-4xl p-0">
              <img src={image.src} alt={image.alt} className="w-full h-auto rounded-lg" />
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
};

export default Gallery;