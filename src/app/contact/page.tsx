"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import Link from "next/link";
import { Mail } from "lucide-react";

export default function ContactPage() {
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

      <div id="contact-info" data-section="contact-info">
        <TextSplitAbout
          title="Get In Touch"
          description={[
            "Have questions about our premium detailing services? Want to book an appointment or schedule a consultation? We're here to help. Our dedicated team is ready to discuss your luxury vehicle's specific needs.",
            "Contact us through any of our convenient channels. We respond promptly to all inquiries and provide personalized service recommendations tailored to your vehicle.",
            "Experience the Golden Car Detailers difference. Reach out today to discover how we can elevate your vehicle's appearance and protection.",
          ]}
          buttons={[
            {
              text: "Schedule Service",
              href: "booking",
            },
          ]}
          showBorder={false}
          useInvertedBackground={true}
        />
      </div>

      <div id="contact-form" data-section="contact-form">
        <ContactCenter
          tag="Get In Touch"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Stay Connected With Golden Car Detailers"
          description="Subscribe to our newsletter for exclusive detailing tips, service updates, special promotions, and insights into premium automotive care for luxury vehicle owners."
          background={{
            variant: "rotated-rays-animated",
          }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="We respect your privacy. Your information is secure and we never share your details with third parties. Unsubscribe anytime."
        />
      </div>

      <div id="contact-response" data-section="contact-response">
        <MetricCardFourteen
          title="Quick Response Times and Dedicated Support"
          tag="Customer Service"
          tagAnimation="slide-up"
          metricsAnimation="slide-up"
          useInvertedBackground={true}
          metrics={[
            {
              id: "1",
              value: "2hrs",
              description: "Average response time to inquiries and booking requests",
            },
            {
              id: "2",
              value: "30+",
              description: "Years combined experience in luxury automotive care",
            },
            {
              id: "3",
              value: "99%",
              description: "Customer retention and satisfaction rate",
            },
            {
              id: "4",
              value: "365",
              description: "Days of service availability including holidays",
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