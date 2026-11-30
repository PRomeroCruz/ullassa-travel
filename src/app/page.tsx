import AboutEva from "@/components/home/AboutEva";
import Community from "@/components/home/Community";
import CustomTrips from "@/components/home/CustomTrips";
import Faq from "@/components/home/Faq";
import FreeTrips from "@/components/home/FreeTrips";
import Hero from "@/components/home/Hero";
import Partners from "@/components/home/Partners";
import QuoteBand from "@/components/home/QuoteBand";
import UpcomingTrips from "@/components/home/UpcomingTrips";

export default function Home() {
  return (
    <>
      <Hero />
      <UpcomingTrips />
      <FreeTrips />
      <QuoteBand />
      <AboutEva />
      <CustomTrips />
      <Community />
      <Faq />
      <Partners />
    </>
  );
}
