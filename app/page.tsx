import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import VenueShowcase from "@/components/VenueShowcase";
import Experiences from "@/components/Experiences";
import Services from "@/components/Services";
import Residences from "@/components/Residences";
import Gallery from "@/components/Gallery";
import Testimonial from "@/components/Testimonial";
import Enquire from "@/components/Enquire";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  "name": "The King's Meadows",
  "description": "Bangalore's most prestigious luxury event venue. Six signature spaces for weddings, corporate conventions, concerts, and grand celebrations — accommodating up to 2,200 guests.",
  "url": "https://www.thekingsmeadows.com",
  "telephone": "+918045678900",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Devanahalli Road",
    "addressLocality": "Bangalore",
    "addressRegion": "Karnataka",
    "postalCode": "562110",
    "addressCountry": "IN",
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "13.1989",
    "longitude": "77.7068",
  },
  "amenityFeature": [
    { "@type": "LocationFeatureSpecification", "name": "The Royal Theatre", "value": "2200 capacity auditorium" },
    { "@type": "LocationFeatureSpecification", "name": "Meadow View Hall", "value": "500 capacity glass hall" },
    { "@type": "LocationFeatureSpecification", "name": "The Meadow", "value": "Open-air lawn for grand outdoor events" },
    { "@type": "LocationFeatureSpecification", "name": "Luxury Suites", "value": "Premium residential accommodation" },
  ],
  "maximumAttendeeCapacity": 2200,
  "sameAs": [
    "https://www.thekingsmeadows.com",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <VenueShowcase />
        <Experiences />
        <Services />
        <Residences />
        <Gallery />
        <Testimonial />
        <Enquire />
      </main>
      <Footer />
    </>
  );
}
