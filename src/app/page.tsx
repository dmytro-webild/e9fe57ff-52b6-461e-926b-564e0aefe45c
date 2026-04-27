"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="large"
        background="noiseDiagonalGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Subham E-Mitra"
      button={{
        text: "Call Now",
        href: "tel:8890100340",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Subham E-Mitra Service"
      description="Expert e-mitra solutions by Parthviraj Meena. Fast, reliable, and digital-first services for all your document and registration needs."
      buttons={[
        {
          text: "Get Started",
          href: "#features",
        },
        {
          text: "Call Now",
          href: "tel:8890100340",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/round-particle-lines-futuristic-gradient-wallpaper_53876-97643.jpg"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Welcome to Subham E-Mitra"
      description={[
        "Owned by Parthviraj Meena, we provide professional e-mitra assistance in your neighborhood. We ensure quality, speed, and accuracy in every service we deliver.",
        "From government documentation to digital payments, we handle it all with care.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="depth-3d"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      features={[
        {
          title: "Form Filling",
          description: "Expert assistance with all government forms.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-documents-stack_23-2151088820.jpg",
          imageAlt: "Form filling",
        },
        {
          title: "Banking Services",
          description: "Secure Aadhar-enabled payment and withdrawal.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-cartoon-view-law-enforcement-building_23-2151419509.jpg",
          imageAlt: "Banking",
        },
        {
          title: "Certificates",
          description: "Fast registration for caste, income, and domicile.",
          imageSrc: "http://img.b2bpic.net/free-photo/black-office-business-equipment-black-background_1387-732.jpg",
          imageAlt: "Certificates",
        },
      ]}
      title="Our Services"
      description="Comprehensive digital solutions tailored to meet your daily requirements."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Basic",
          price: "₹50",
          subtitle: "Per document submission",
          features: [
            "Quick processing",
            "Data validation",
            "Email/Print included",
          ],
          buttons: [
            {
              text: "Select",
              href: "#contact",
            },
          ],
        },
        {
          id: "premium",
          badge: "Premium",
          price: "₹200",
          subtitle: "Comprehensive registration",
          features: [
            "Priority handling",
            "Document pickup",
            "End-to-end status tracking",
          ],
          buttons: [
            {
              text: "Select",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Affordable Service Fees"
      description="Transparent pricing for all our digital assistance services."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Proven Track Record"
      tag="Our Impact"
      metrics={[
        {
          id: "m1",
          value: "1500+",
          description: "Documents Filed",
        },
        {
          id: "m2",
          value: "500+",
          description: "Happy Clients",
        },
        {
          id: "m3",
          value: "24/7",
          description: "Support Ready",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Great Service",
          quote: "Parthviraj provided excellent help with my application.",
          name: "Rahul S.",
          role: "Resident",
          imageSrc: "http://img.b2bpic.net/free-photo/feedback-comment-survey-support-response-bar-word_53876-133786.jpg",
        },
        {
          id: "t2",
          title: "Fast Processing",
          quote: "Efficient and accurate digital services.",
          name: "Anita K.",
          role: "Student",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-standing-with-arms-crossed-kitchen_107420-12356.jpg",
        },
        {
          id: "t3",
          title: "Reliable E-Mitra",
          quote: "I get all my work done here seamlessly.",
          name: "Vikram M.",
          role: "Business Owner",
          imageSrc: "http://img.b2bpic.net/free-photo/hispanic-young-man-smiling-wearing-headphones-university-campus_839833-11696.jpg",
        },
        {
          id: "t4",
          title: "Very Professional",
          quote: "Supportive staff and timely updates.",
          name: "Sonia P.",
          role: "Teacher",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-dentist-dentistry-concept-dental-treatment_169016-66975.jpg",
        },
        {
          id: "t5",
          title: "Trusted Partner",
          quote: "The go-to e-mitra point for our village.",
          name: "Rajesh T.",
          role: "Farmer",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-man-saluting_23-2149061659.jpg",
        },
      ]}
      title="What Clients Say"
      description="Reliable services that make a difference."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "What documents do I need?",
          content: "It depends on the application, contact us for a full list.",
        },
        {
          id: "faq2",
          title: "Do you offer home delivery?",
          content: "Yes, for specific high-value services.",
        },
        {
          id: "faq3",
          title: "How can I contact you?",
          content: "Call Parthviraj at 8890100340.",
        },
      ]}
      title="Need Help? FAQs"
      description="Common questions regarding our e-mitra services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated",
      }}
      text="Contact Subham E-Mitra Today! Call Parthviraj Meena at 8890100340 for quick assistance."
      buttons={[
        {
          text: "Call Now",
          href: "tel:8890100340",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Subham E-Mitra"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Call: 8890100340",
              href: "tel:8890100340",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Subham E-Mitra. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
