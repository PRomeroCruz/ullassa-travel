import AboutEva from "@/components/home/AboutEva";
import Community from "@/components/home/Community";
import CustomTrips from "@/components/home/CustomTrips";
import Faq from "@/components/home/Faq";
import FreeTrips from "@/components/home/FreeTrips";
import Hero from "@/components/home/Hero";
import Partners from "@/components/home/Partners";
import QuoteBand from "@/components/home/QuoteBand";
import UpcomingTrips from "@/components/home/UpcomingTrips";
import { getUpcomingTrips, tripDates } from "@/data/trips";

export default function Home() {
  // Solo los viajes próximos con foto entran en el pase de fotos de la portada
  const slides = getUpcomingTrips().flatMap((trip) =>
    trip.image
      ? [
          {
            slug: trip.slug,
            destination: trip.destination,
            dates: tripDates(trip),
            image: trip.image,
            imagePosition: trip.imagePosition,
          },
        ]
      : [],
  );

  return (
    <>
      <Hero slides={slides} />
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
