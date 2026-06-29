import FeaturedCourses from "../components/ui/FeaturedCourses";
import HeroSection from "../components/ui/HeroSection";
import MusiccardTestimonial from "../components/Testimonialcard";
import WhyChooseUs from "../components/ui/WhyChooseus";
import { GridBackgroundDemo } from "../components/ui/Background";
import { InfiniteMovingCards } from "../components/ui/infinite-moving-cards";
import { cn } from "../utils/cn";
import UpcomingWebinar from "../components/ui/upcoimingwebinar";  
import Instructor from "../components/ui/Instructor";
import Footer from "../components/ui/Foooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02] ">
    

     <HeroSection />

     <FeaturedCourses />

<WhyChooseUs />


<MusiccardTestimonial />

<UpcomingWebinar />
      
      <Instructor />

      <Footer />
    </main>
  );
}

