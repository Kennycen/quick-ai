import AiTools from "../components/ai-tools";
import Footer from "../components/footer";
import Hero from "../components/hero";
import Navbar from "../components/navbar";
import Plan from "../components/plan";
import Testimonial from "../components/testimonial";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AiTools />
      <Testimonial />
      <Plan />
      <Footer />
    </>
  );
}
