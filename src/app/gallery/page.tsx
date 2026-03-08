"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import { Sparkles, Mail, Star } from "lucide-react";

export default function GalleryPage() {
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

      <div id="before-after-gallery" data-section="before-after-gallery">
        <ProductCardTwo
          title="Before & After Transformations"
          description="Witness the stunning results of our professional detailing services. Each gallery showcase represents our commitment to excellence and meticulous attention to detail."
          tag="Gallery"
          tagIcon={Sparkles}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
          gridVariant="uniform-all-items-equal"
          products={[
            {
              id: "1",
              brand: "Golden Detailers",
              name: "Full Restoration",
              price: "Premium",
              rating: 5,
              reviewCount: "2.3k+",
              imageSrc: "http://img.b2bpic.net/free-photo/man-polish-car-garage_1157-36577.jpg",
              imageAlt: "before after car detailing transformation",
            },
            {
              id: "2",
              brand: "Golden Detailers",
              name: "Paint Correction",
              price: "Premium",
              rating: 5,
              reviewCount: "1.8k+",
              imageSrc: "http://img.b2bpic.net/free-photo/car-wrapping-with-foil-car-service_1303-32329.jpg",
              imageAlt: "luxury car paint correction transformation",
            },
            {
              id: "3",
              brand: "Golden Detailers",
              name: "Ceramic Coating",
              price: "Premium",
              rating: 5,
              reviewCount: "2.1k+",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193558.jpg?_wi=3",
              imageAlt: "ceramic coating application luxury car",
            },
          ]}
        />
      </div>

      <div id="gallery-testimonials" data-section="gallery-testimonials">
        <TestimonialCardSixteen
          testimonials={[
            {
              id: "1",
              name: "Michael Thompson",
              role: "Lamborghini Owner",
              company: "Automotive Enthusiast",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-elegant-groom-posing_23-2150327171.jpg?_wi=3",
            },
            {
              id: "2",
              name: "Sarah Mitchell",
              role: "Executive",
              company: "Premium Clientele",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/brunette-businesswoman-taking-selfie_23-2148142674.jpg?_wi=3",
            },
            {
              id: "3",
              name: "David Richardson",
              role: "Mercedes Collector",
              company: "Automotive Connoisseur",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/happy-beautiful-blonde-woman-wearing-white-shirt-standing-co-working-space-holding-notepad-with-papers-posing_74855-9950.jpg?_wi=3",
            },
          ]}
          kpiItems={[
            { value: "500+", label: "Gallery Transformations" },
            { value: "99%", label: "Customer Impressed" },
            { value: "100%", label: "Quality Guaranteed" },
          ]}
          animationType="slide-up"
          title="Gallery Highlights from Our Clients"
          description="See the exceptional results and transformations we've delivered to luxury vehicle owners"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="gallery-contact" data-section="gallery-contact">
        <ContactCenter
          tag="Book Your Transformation"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Ready to Transform Your Vehicle?"
          description="Let our premium detailing team work their magic on your luxury automobile. Subscribe for exclusive gallery updates and special detailing packages."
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