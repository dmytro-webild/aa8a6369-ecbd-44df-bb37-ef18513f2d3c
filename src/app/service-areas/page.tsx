"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import { Shield, Zap, Award, CheckCircle, Heart, MapPin } from "lucide-react";

export default function ServiceAreasPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="largeSmall"
      background="aurora"
      cardStyle="gradient-radial"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Golden Car Detailers"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Services", id: "services" },
            { name: "Gallery", id: "gallery" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
          ]}
          button={{
            text: "Book Now",
            href: "booking",
          }}
        />
      </div>

      <div id="service-areas-hero" data-section="service-areas-hero">
        <TextSplitAbout
          title="Service Areas & Coverage"
          description={[
            "Golden Car Detailers proudly serves the premium automotive community across multiple locations. Our strategically positioned facilities ensure convenient access to world-class detailing services for luxury vehicle owners.",
            "We maintain service standards across all locations with the same commitment to excellence and premium care that defines our brand. Each facility is fully equipped with advanced equipment and staffed by certified professionals.",
            "Whether you're local or traveling through our service regions, we're here to provide the premium detailing experience your luxury vehicle deserves.",
          ]}
          buttons={[
            {
              text: "Schedule Service",
              href: "booking",
            },
          ]}
          showBorder={true}
          useInvertedBackground={false}
        />
      </div>

      <div id="service-locations" data-section="service-locations">
        <FeatureBorderGlow
          features={[
            {
              icon: MapPin,
              title: "Downtown Location",
              description: "Central hub with premium facilities, state-of-the-art equipment, and dedicated valet service for luxury vehicles. Expert team specializing in exotic car care.",
            },
            {
              icon: Shield,
              title: "Northside Facility",
              description: "Full-service detailing center featuring advanced ceramic coating application, paint correction lab, and climate-controlled storage for high-end vehicles.",
            },
            {
              icon: Zap,
              title: "Westside Express",
              description: "Quick-turn detailing center for routine maintenance, exterior shine, interior refresh, and mobile services for customers on the go.",
            },
            {
              icon: Award,
              title: "Premium Showroom",
              description: "Luxury preparation facility for dealerships and private collectors. Specializes in pre-sale detailing and exotic vehicle conditioning.",
            },
            {
              icon: Heart,
              title: "Mobile Service Team",
              description: "We bring premium detailing to your location. Mobile units equipped for exterior detailing, ceramic coating touch-ups, and protective treatments.",
            },
            {
              icon: CheckCircle,
              title: "Concierge Service",
              description: "White-glove service for high-value vehicle owners. Direct booking, priority scheduling, and personalized detailing consultations.",
            },
          ]}
          title="Our Service Locations"
          description="Premium detailing facilities strategically located to serve luxury vehicle owners across the region"
          tag="Coverage Area"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="coverage-metrics" data-section="coverage-metrics">
        <MetricCardFourteen
          title="Expanding Excellence - Our Growing Service Network"
          tag="Reach & Impact"
          tagAnimation="slide-up"
          metricsAnimation="slide-up"
          useInvertedBackground={false}
          metrics={[
            {
              id: "1",
              value: "6",
              description: "Premium service locations serving the luxury automotive community",
            },
            {
              id: "2",
              value: "50+",
              description: "Certified professional detailers across all facilities",
            },
            {
              id: "3",
              value: "24/7",
              description: "Customer support and emergency detailing service availability",
            },
            {
              id: "4",
              value: "100%",
              description: "Fleet equipped with latest detailing technology and eco-friendly processes",
            },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Golden Car Detailers"
          leftLink={{
            text: "Privacy Policy",
            href: "#",
          }}
          rightLink={{
            text: "Terms of Service",
            href: "#",
          }}
        />
      </div>
    </ThemeProvider>
  );
}