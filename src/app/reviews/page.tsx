"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Star } from "lucide-react";
import Link from "next/link";

export default function ReviewsPage() {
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

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          testimonials={[
            {
              id: "1",
              name: "Michael Thompson",
              role: "Lamborghini Owner",
              company: "Automotive Enthusiast",
              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/front-view-elegant-groom-posing_23-2150327171.jpg?_wi=4",
              imageAlt: "professional man business portrait headshot",
            },
            {
              id: "2",
              name: "Sarah Mitchell",
              role: "Executive",
              company: "Premium Clientele",
              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/brunette-businesswoman-taking-selfie_23-2148142674.jpg?_wi=4",
              imageAlt: "luxury car owner customer portrait",
            },
            {
              id: "3",
              name: "David Richardson",
              role: "Mercedes Collector",
              company: "Automotive Connoisseur",
              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/happy-beautiful-blonde-woman-wearing-white-shirt-standing-co-working-space-holding-notepad-with-papers-posing_74855-9950.jpg?_wi=4",
              imageAlt: "luxury vehicle owner satisfied customer",
            },
            {
              id: "4",
              name: "Victoria Chen",
              role: "Business Owner",
              company: "Luxury Vehicle Owner",
              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/confident-cheerful-businesswoman_1262-21021.jpg?_wi=3",
              imageAlt: "luxury brand enthusiast customer profile",
            },
          ]}
          kpiItems={[
            { value: "5,000+", label: "Vehicles Detailed" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "12+", label: "Years Excellence" },
          ]}
          animationType="slide-up"
          title="What Our Clients Say"
          description="Hear from satisfied luxury car owners who trust Golden Car Detailers with their prized vehicles"
          tag="Customer Testimonials"
          tagIcon={Star}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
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
              description:
                "Premium vehicles meticulously detailed with precision and care",
            },
            {
              id: "2",
              value: "15+",
              description:
                "Industry awards and recognitions for detailing excellence",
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