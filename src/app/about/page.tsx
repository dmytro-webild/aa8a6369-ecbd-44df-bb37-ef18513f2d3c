"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import { Crown, Shield, Sparkles, Zap, Award, CheckCircle, Heart, Mail } from "lucide-react";

export default function AboutPage() {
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
          button={{ text: "Book Now", href: "booking" }}
        />
      </div>

      <div id="about-intro" data-section="about-intro">
        <TextSplitAbout
          title="Golden Car Detailers"
          description={[
            "Golden Car Detailers is a professional auto detailing brand dedicated to restoring, protecting, and enhancing luxury vehicles. With over a decade of experience in premium automotive care, we combine meticulous craftsmanship with cutting-edge technology.",
            "Our mission is to deliver excellence in every detail. We specialize in ceramic coatings, paint correction, and comprehensive detailing services that exceed industry standards and client expectations.",
            "Every vehicle receives our full attention and dedication to quality. We use only premium products and advanced techniques to ensure your luxury automobile receives the care it deserves.",
          ]}
          buttons={[{ text: "Learn More About Our Services", href: "services" }]}
          showBorder={true}
          useInvertedBackground={true}
        />
      </div>

      <div id="about-advantages" data-section="about-advantages">
        <FeatureBorderGlow
          title="Why Choose Golden Car Detailers"
          description="Experience the pinnacle of automotive care with our premium services and dedicated team of professionals"
          tag="Our Advantages"
          tagIcon={Crown}
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          features={[
            {
              icon: Shield,
              title: "Premium Protection",
              description: "Advanced ceramic coatings and protective treatments that shield your investment from environmental damage",
            },
            {
              icon: Sparkles,
              title: "Expert Restoration",
              description: "Professional paint correction and detailing that restores your vehicle to showroom condition",
            },
            {
              icon: Zap,
              title: "Premium Products",
              description: "Only the highest-quality automotive care products and equipment for superior results",
            },
            {
              icon: Award,
              title: "Certified Professionals",
              description: "Highly trained and certified detailing experts with passion for automotive excellence",
            },
            {
              icon: CheckCircle,
              title: "Guaranteed Satisfaction",
              description: "100% satisfaction guarantee on all services with attention to every detail",
            },
            {
              icon: Heart,
              title: "Luxury Focus",
              description: "Specialized expertise in high-end and exotic vehicle care with meticulous precision",
            },
          ]}
        />
      </div>

      <div id="about-metrics" data-section="about-metrics">
        <MetricCardFourteen
          title="Proven Excellence in Premium Automotive Care"
          tag="Our Impact"
          tagAnimation="slide-up"
          metricsAnimation="slide-up"
          useInvertedBackground={true}
          metrics={[
            {
              id: "1",
              value: "5000+",
              description: "Premium vehicles meticulously detailed with precision and care",
            },
            {
              id: "2",
              value: "15+",
              description: "Industry awards and recognitions for detailing excellence",
            },
            {
              id: "3",
              value: "12yrs",
              description: "Years of dedicated service to luxury automotive clientele",
            },
            {
              id: "4",
              value: "98%",
              description: "Client satisfaction and repeat business rate",
            },
          ]}
        />
      </div>

      <div id="about-contact" data-section="about-contact">
        <ContactCenter
          tag="Get In Touch"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Stay Updated With Our Latest Offers"
          description="Subscribe to receive exclusive detailing tips, special promotions, and updates on our premium services for luxury vehicle owners."
          background={{ variant: "rotated-rays-animated" }}
          useInvertedBackground={true}
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="We respect your privacy. Your information is secure and we never share your details with third parties."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Golden Car Detailers"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms of Service", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}