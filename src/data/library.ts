export const services = [
  {
    icon: "BookOpenCheck",
    title: "Book Lending",
    description: "Borrow from our vast collection of fiction, non-fiction, and children's books.",
  },
  {
    icon: "Laptop",
    title: "E-Books & Audiobooks",
    description: "Access thousands of digital titles from the comfort of your home through our online portal.",
  },
  {
    icon: "Library",
    title: "Quiet Study Spaces",
    description: "Find the perfect spot to study, work, or read in our designated quiet zones.",
  },
  {
    icon: "Users",
    title: "Community Workshops",
    description: "Join our workshops on topics ranging from creative writing to digital literacy.",
  },
  {
    icon: "Calendar",
    title: "Events & Author Talks",
    description: "Attend engaging events, book clubs, and talks from local and renowned authors.",
  },
  {
    icon: "Computer",
    title: "Public Computers & Wi-Fi",
    description: "Free access to computers with internet, printing services, and high-speed Wi-Fi.",
  },
];

export const testimonials = [
  {
    quote: "Hounslow Library is a true gem. The staff are incredibly helpful, and the selection of books is fantastic. It's my favourite place to unwind.",
    name: "Sarah L.",
    role: "Local Resident",
  },
  {
    quote: "The children's section is amazing! My kids love the weekly story time sessions. It's a wonderful resource for families in the community.",
    name: "David Chen",
    role: "Parent",
  },
  {
    quote: "As a student, the quiet study spaces are a lifesaver. It's the perfect environment to focus and get work done. Highly recommend!",
    name: "Aisha Khan",
    role: "University Student",
  },
  {
    quote: "I recently attended a digital skills workshop here and it was brilliant. The library offers so much more than just books.",
    name: "Tom P.",
    role: "Workshop Attendee",
  },
];

export const galleryImages = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `https://picsum.photos/seed/${i + 1}lib/800/600`,
  alt: `Library view ${i + 1}`,
}));

export const openingHours: { [key: string]: string } = {
  Monday: "9:00 AM - 7:00 PM",
  Tuesday: "9:00 AM - 7:00 PM",
  Wednesday: "9:00 AM - 7:00 PM",
  Thursday: "10:00 AM - 8:00 PM",
  Friday: "9:00 AM - 6:00 PM",
  Saturday: "10:00 AM - 5:00 PM",
  Sunday: "Closed",
};