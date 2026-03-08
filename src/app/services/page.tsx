"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Wrench, Crown, Shield, Sparkles, Zap, Award, CheckCircle, Heart, Star } from "lucide-react";

export default function ServicesPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "Gallery", id: "gallery" },
    { name: "About", id: "about" },
    { name: "Reviews", id: "reviews" },
  ];

  const handleNavClick = (id: string) => {
    if (id === "/") {
      window.location.href = "/";
    } else if (id.startsWith("/")) {
      window.location.href = id;
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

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
          button={{ text: "Book Now", href: "booking" }}
          brandName="Golden Car Detailers"
        />
      </div>

      <div id="services" data-section="services">
        <ProductCardTwo
          title="Our Premium Services"
          description="Comprehensive detailing solutions tailored to preserve and enhance your luxury vehicle"
          tag="Service Menu"
          tagIcon={Wrench}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
          gridVariant="uniform-all-items-equal"
          products={[
            {
              id: "1",
              brand: "Golden Detailers",
              name: "Full Interior Detailing",
              price: "$599",
              rating: 5,
              reviewCount: "1.2k+",
              imageSrc: "http://img.b2bpic.net/free-photo/wide-angle-shot-interior-car-including-red-steering-wheel-white-seats_181624-18763.jpg?_wi=2",
              imageAlt: "Professional Interior Detailing Service",
            },
            {
              id: "2",
              brand: "Golden Detailers",
              name: "Exterior Detailing",
              price: "$449",
              rating: 5,
              reviewCount: "1.5k+",
              imageSrc: "http://img.b2bpic.net/free-photo/handsomen-man-black-sweater-washing-his-car_1157-35955.jpg?_wi=2",
              imageAlt: "Premium Exterior Detailing Service",
            },
            {
              id: "3",
              brand: "Golden Detailers",
              name: "Ceramic Coating",
              price: "$799",
              rating: 5,
              reviewCount: "980+",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193558.jpg?_wi=2",
              imageAlt: "Professional Ceramic Coating Application",
            },
            {
              id: "4",
              brand: "Golden Detailers",
              name: "Paint Correction",
              price: "$699",
              rating: 5,
              reviewCount: "850+",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193581.jpg?_wi=2",
              imageAlt: "Expert Paint Correction Service",
            },
            {
              id: "5",
              brand: "Golden Detailers",
              name: "Headlight Restoration",
              price: "$199",
              rating: 5,
              reviewCount: "650+",
              imageSrc: "http://img.b2bpic.net/free-photo/young-man-polishing-his-car-with-rag_1303-21781.jpg?_wi=2",
              imageAlt: "Professional Headlight Restoration",
            },
            {
              id: "6",
              brand: "Golden Detailers",
              name: "Engine Bay Cleaning",
              price: "$349",
              rating: 5,
              reviewCount: "720+",
              imageSrc: "http://img.b2bpic.net/free-photo/man-washing-engine-station_1157-36599.jpg?_wi=2",
              imageAlt: "Premium Engine Bay Detailing Service",
            },
          ]}
        />
      </div>

      <div id="benefits" data-section="benefits">
        <FeatureBorderGlow
          title="Service Benefits & Quality Assurance"
          description="Learn why our premium services stand out from the competition with industry-leading techniques and dedicated expertise"
          tag="Quality Promise"
          tagIcon={Shield}
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          features={[
            {
              icon: Award,
              title: "Industry Certified",
              description: "Certified professionals trained in the latest automotive detailing and ceramic coating techniques",
            },
            {
              icon: CheckCircle,
              title: "100% Satisfaction",
              description: "Complete satisfaction guarantee with detailed service inspection and quality assurance protocols",
            },
            {
              icon: Heart,
              title: "Luxury Vehicle Specialists",
              description: "Specialized expertise in high-end, exotic, and luxury vehicles with meticulous care standards",
            },
            {
              icon: Sparkles,
              title: "Premium Products Only",
              description: "Exclusively use professional-grade and premium automotive care products for superior results",
            },
            {
              icon: Zap,
              title: "Advanced Equipment",
              description: "State-of-the-art detailing equipment and technology for efficient and effective service delivery",
            },
            {
              icon: Crown,
              title: "VIP Service Treatment",
              description: "Premium customer service experience with personalized attention and dedicated support throughout",
            },
          ]}
        />
      </div>

      <div id="service-testimonials" data-section="service-testimonials">
        <TestimonialCardSixteen
          title="Client Reviews & Success Stories"
          description="Discover why luxury vehicle owners choose Golden Car Detailers for their premium automotive care needs"
          tag="Service Reviews"
          tagIcon={Star}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",
              name: "Michael Thompson",
              role: "Lamborghini Owner",
              company: "Automotive Enthusiast",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-elegant-groom-posing_23-2150327171.jpg?_wi=2",
              imageAlt: "professional man business portrait headshot",
            },
            {
              id: "2",
              name: "Sarah Mitchell",
              role: "Executive",
              company: "Premium Clientele",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/brunette-businesswoman-taking-selfie_23-2148142674.jpg?_wi=2",
              imageAlt: "luxury car owner customer portrait",
            },
            {
              id: "3",
              name: "David Richardson",
              role: "Mercedes Collector",
              company: "Automotive Connoisseur",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/happy-beautiful-blonde-woman-wearing-white-shirt-standing-co-working-space-holding-notepad-with-papers-posing_74855-9950.jpg?_wi=2",
              imageAlt: "luxury vehicle owner satisfied customer",
            },
            {
              id: "4",
              name: "Victoria Chen",
              role: "Business Owner",
              company: "Luxury Vehicle Owner",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/confident-cheerful-businesswoman_1262-21021.jpg?_wi=2",
              imageAlt: "luxury brand enthusiast customer profile",
            },
          ]}
          kpiItems={[
            { value: "1,500+", label: "Services Completed" },
            { value: "99%", label: "Service Satisfaction" },
            { value: "5,000+", label: "Happy Clients" },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Golden Car Detailers"
          leftLink={{ text: "Privacy Policy", href: "/" }}
          rightLink={{ text: "Terms of Service", href: "/" }}
        />
      </div>
    </ThemeProvider>
  );
}