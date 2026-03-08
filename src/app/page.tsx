"use client";

import Link from "next/link";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboard from "@/components/sections/hero/HeroBillboard";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Sparkles, Crown, Shield, Zap, Award, CheckCircle, Heart, Wrench, Star, Mail } from "lucide-react";

export default function HomePage() {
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

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Premium Car Detailing & Ceramic Coating"
          description="Professional auto detailing services designed to restore, protect and enhance your vehicle with precision and luxury. Experience the difference premium care makes."
          background={{ variant: "sparkles-gradient" }}
          tag="Luxury Automotive Care"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Book Appointment", href: "booking" },
            { text: "Get Free Quote", href: "contact" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/confident-young-man-sunglasses-sits-inside-black-sport-retro-car_8353-4972.jpg"
          imageAlt="Luxury Lamborghini Sports Car - Premium Detailing"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Golden Car Detailers"
          description={[
            "Golden Car Detailers is a professional auto detailing brand dedicated to restoring, protecting, and enhancing luxury vehicles. With over a decade of experience in premium automotive care, we combine meticulous craftsmanship with cutting-edge technology.",
            "Our mission is to deliver excellence in every detail. We specialize in ceramic coatings, paint correction, and comprehensive detailing services that exceed industry standards and client expectations.",
            "Every vehicle receives our full attention and dedication to quality. We use only premium products and advanced techniques to ensure your luxury automobile receives the care it deserves.",
          ]}
          buttons={[{ text: "Learn More About Us", href: "/" }]}
          showBorder={true}
          useInvertedBackground={true}
        />
      </div>

      <div id="features" data-section="features">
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
              imageSrc: "http://img.b2bpic.net/free-photo/wide-angle-shot-interior-car-including-red-steering-wheel-white-seats_181624-18763.jpg?_wi=1",
              imageAlt: "Professional Interior Detailing Service",
            },
            {
              id: "2",
              brand: "Golden Detailers",
              name: "Exterior Detailing",
              price: "$449",
              rating: 5,
              reviewCount: "1.5k+",
              imageSrc: "http://img.b2bpic.net/free-photo/handsomen-man-black-sweater-washing-his-car_1157-35955.jpg?_wi=1",
              imageAlt: "Premium Exterior Detailing Service",
            },
            {
              id: "3",
              brand: "Golden Detailers",
              name: "Ceramic Coating",
              price: "$799",
              rating: 5,
              reviewCount: "980+",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193558.jpg?_wi=1",
              imageAlt: "Professional Ceramic Coating Application",
            },
            {
              id: "4",
              brand: "Golden Detailers",
              name: "Paint Correction",
              price: "$699",
              rating: 5,
              reviewCount: "850+",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193581.jpg?_wi=1",
              imageAlt: "Expert Paint Correction Service",
            },
            {
              id: "5",
              brand: "Golden Detailers",
              name: "Headlight Restoration",
              price: "$199",
              rating: 5,
              reviewCount: "650+",
              imageSrc: "http://img.b2bpic.net/free-photo/young-man-polishing-his-car-with-rag_1303-21781.jpg?_wi=1",
              imageAlt: "Professional Headlight Restoration",
            },
            {
              id: "6",
              brand: "Golden Detailers",
              name: "Engine Bay Cleaning",
              price: "$349",
              rating: 5,
              reviewCount: "720+",
              imageSrc: "http://img.b2bpic.net/free-photo/man-washing-engine-station_1157-36599.jpg?_wi=1",
              imageAlt: "Premium Engine Bay Detailing Service",
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="What Our Clients Say"
          description="Hear from satisfied luxury car owners who trust Golden Car Detailers with their prized vehicles"
          tag="Customer Testimonials"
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
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-elegant-groom-posing_23-2150327171.jpg?_wi=1",
              imageAlt: "professional man business portrait headshot",
            },
            {
              id: "2",
              name: "Sarah Mitchell",
              role: "Executive",
              company: "Premium Clientele",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/brunette-businesswoman-taking-selfie_23-2148142674.jpg?_wi=1",
              imageAlt: "luxury car owner customer portrait",
            },
            {
              id: "3",
              name: "David Richardson",
              role: "Mercedes Collector",
              company: "Automotive Connoisseur",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/happy-beautiful-blonde-woman-wearing-white-shirt-standing-co-working-space-holding-notepad-with-papers-posing_74855-9950.jpg?_wi=1",
              imageAlt: "luxury vehicle owner satisfied customer",
            },
            {
              id: "4",
              name: "Victoria Chen",
              role: "Business Owner",
              company: "Luxury Vehicle Owner",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/confident-cheerful-businesswoman_1262-21021.jpg?_wi=1",
              imageAlt: "luxury brand enthusiast customer profile",
            },
          ]}
          kpiItems={[
            { value: "5,000+", label: "Vehicles Detailed" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "12+", label: "Years Excellence" },
          ]}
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

      <div id="contact" data-section="contact">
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
          leftLink={{ text: "Privacy Policy", href: "/" }}
          rightLink={{ text: "Terms of Service", href: "/" }}
        />
      </div>
    </ThemeProvider>
  );
}