"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Mail, Shield, Sparkles, Zap, Award, CheckCircle, Heart } from "lucide-react";
import Link from "next/link";

export default function BookingPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "Gallery", id: "/gallery" },
    { name: "About", id: "/about" },
    { name: "Reviews", id: "/reviews" },
  ];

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
          navItems={navItems}
          button={{ text: "Book Now", href: "/booking" }}
          brandName="Golden Car Detailers"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Book Your Premium Detailing"
          description={[
            "Schedule your luxury vehicle's transformation with Golden Car Detailers. Our premium booking process ensures personalized attention and the highest standard of service.",
            "Each appointment is customized to your vehicle's specific needs. Our expert technicians assess your car and recommend the perfect combination of our services to enhance and protect your investment.",
            "We offer flexible scheduling for your convenience, with state-of-the-art facilities and comprehensive care tailored to luxury and exotic vehicles.",
          ]}
          buttons={[{ text: "View Our Services", href: "#" }]}
          showBorder={true}
          useInvertedBackground={true}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureBorderGlow
          title="Why Choose Golden Car Detailers"
          description="Experience the pinnacle of automotive care with our premium services and dedicated team of professionals"
          tag="Our Advantages"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          features={[
            {
              icon: Shield,
              title: "Premium Protection",
              description:
                "Advanced ceramic coatings and protective treatments that shield your investment from environmental damage",
            },
            {
              icon: Sparkles,
              title: "Expert Restoration",
              description:
                "Professional paint correction and detailing that restores your vehicle to showroom condition",
            },
            {
              icon: Zap,
              title: "Premium Products",
              description:
                "Only the highest-quality automotive care products and equipment for superior results",
            },
            {
              icon: Award,
              title: "Certified Professionals",
              description:
                "Highly trained and certified detailing experts with passion for automotive excellence",
            },
            {
              icon: CheckCircle,
              title: "Guaranteed Satisfaction",
              description:
                "100% satisfaction guarantee on all services with attention to every detail",
            },
            {
              icon: Heart,
              title: "Luxury Focus",
              description:
                "Specialized expertise in high-end and exotic vehicle care with meticulous precision",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get In Touch"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Schedule Your Appointment Today"
          description="Reserve your slot for premium auto detailing services. Our team will reach out to confirm your booking and discuss your vehicle's specific needs."
          background={{ variant: "rotated-rays-animated" }}
          useInvertedBackground={true}
          inputPlaceholder="Enter your email"
          buttonText="Book Now"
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