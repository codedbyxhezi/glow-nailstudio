import AppointmentSteps from "@/components/AppointmentSteps/AppointmentSteps";
import BookingCTA from "@/components/BookingCTA/BookingCTA";
import ContactSection from "@/components/ContactSection/ContactSection";
import FAQ from "@/components/FAQ/FAQ";
import FloatingActions from "@/components/FloatingActions/FloatingActions";
import Footer from "@/components/Footer/Footer";
import Gallery from "@/components/Gallery/Gallery";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import MobileBookingBar from "@/components/MobileBookingBar/MobileBookingBar";
import RevealSection from "@/components/RevealSection/RevealSection";
import Reviews from "@/components/Reviews/Reviews";
import ServiceFinder from "@/components/ServiceFinder/ServiceFinder";
import Services from "@/components/Services/Services";
import StudioIntro from "@/components/StudioIntro/StudioIntro";
import TrustHighlights from "@/components/TrustHighlights/TrustHighlights";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <RevealSection
          variant="fade"
          repeat
        >
          <TrustHighlights />
        </RevealSection>

        <RevealSection variant="fade">
          <StudioIntro />
        </RevealSection>

        <RevealSection variant="up">
          <ServiceFinder />
        </RevealSection>

        <RevealSection variant="up">
          <Services />
        </RevealSection>

        <RevealSection variant="up">
          <AppointmentSteps />
        </RevealSection>

        <RevealSection variant="scale">
          <Gallery />
        </RevealSection>

        <RevealSection variant="up">
          <Reviews />
        </RevealSection>

        <RevealSection variant="fade">
          <FAQ />
        </RevealSection>

        <RevealSection variant="scale">
          <BookingCTA />
        </RevealSection>

        <RevealSection variant="up">
          <ContactSection />
        </RevealSection>
      </main>

      <Footer />
      <FloatingActions />
      <MobileBookingBar />
    </>
  );
}