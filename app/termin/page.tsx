import BookingPage from "@/components/BookingPage/BookingPage";
import FloatingActions from "@/components/FloatingActions/FloatingActions";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";

export default function TerminPage() {
  return (
    <>
      <Header />

      <main>
        <BookingPage />
      </main>

      <Footer />
      <FloatingActions />
    </>
  );
}