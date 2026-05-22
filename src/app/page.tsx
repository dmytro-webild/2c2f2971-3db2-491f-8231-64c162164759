"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSmallSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="inset"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Pulse",
          id: "hero",
        },
        {
          name: "Stream",
          id: "features",
        },
        {
          name: "Identity",
          id: "about",
        },
        {
          name: "Circle",
          id: "testimonials",
        },
        {
          name: "Igniting",
          id: "contact",
        },
      ]}
      brandName="NOWZONE"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="NOWZONE"
      description="The future of real human connection. Capture the NOW. Drop your reality. Pulse is live."
      buttons={[
        {
          text: "Pulse Now",
          href: "#",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-abstract-technology-background-with-flowing-digital-particles_1048-15439.jpg",
          imageAlt: "futuristic energy pulse abstract",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-with-virtual-reality-headset_23-2148912806.jpg",
          imageAlt: "floating interface elements high tech",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/blue-light-portrait-background_23-2149594592.jpg",
          imageAlt: "cinematic hand holding device neon",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-light-streaks-with-spheres_1017-2806.jpg",
          imageAlt: "holographic data connection nodes",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-camera-lens_23-2150866177.jpg",
          imageAlt: "futuristic camera lens glowing blue",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/clothing-store-with-blurred-effect_23-2148164733.jpg",
          imageAlt: "motion blurred night lights",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Live Pulse",
          author: "Real-time",
          description: "Share moments only as they happen.",
          tags: [
            "Instant",
            "Authentic",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/colorful-3d-shapes-vaporwave-style_23-2148981127.jpg",
        },
        {
          id: "f2",
          title: "Camera-First UX",
          author: "Intuitive",
          description: "Designed for instant capture and sharing.",
          tags: [
            "Direct",
            "Flow",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/orange-yellow-futuristic-screens_53876-105389.jpg",
        },
        {
          id: "f3",
          title: "Smart Ecosystem",
          author: "AI Powered",
          description: "Smart discovery and trend detection.",
          tags: [
            "AI",
            "Viral",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-concept-with-prism-light-deflection_23-2148599275.jpg",
        },
      ]}
      title="Igniting Worldwide"
      description="NOWZONE builds a next-gen social ecosystem where only raw, authentic capture prevails. No galleries, no fakes, just reality."
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="IDENTITY"
      title="Your Digital Aura"
      description="NOWZONE transforms your digital identity into a responsive, motion-integrated experience that reflects your raw personality."
      subdescription="Every element interacts with your current emotional pulse."
      icon={Zap}
      imageSrc="http://img.b2bpic.net/free-photo/hard-drive-with-blue-light-high-angle_23-2149413378.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Game Changer",
          quote: "I've never felt more connected to my friends.",
          name: "Sarah J.",
          role: "Creator",
          imageSrc: "http://img.b2bpic.net/free-photo/urban-portrait-young-man-with-orange-hair_23-2149122916.jpg",
        },
        {
          id: "t2",
          title: "Pure Authenticity",
          quote: "Finally, a platform that doesn't feel like a filter.",
          name: "Marcus V.",
          role: "Influencer",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-young-woman-checking-her-phone_23-2148452656.jpg",
        },
        {
          id: "t3",
          title: "Addictive Tech",
          quote: "The camera flow is just so smooth.",
          name: "Elena R.",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/going-out-concept-with-girl-night_23-2148140733.jpg",
        },
        {
          id: "t4",
          title: "Cultural Icon",
          quote: "NOWZONE is defining the next era of internet.",
          name: "David W.",
          role: "Tech Lead",
          imageSrc: "http://img.b2bpic.net/free-photo/content-african-american-guy-sitting-table-using-laptop_74855-15139.jpg",
        },
        {
          id: "t5",
          title: "Seamless",
          quote: "The AI integration feels truly helpful.",
          name: "Chloe B.",
          role: "Artist",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-man-with-fluorescent-make-up_23-2148410126.jpg",
        },
      ]}
      title="NOWZONE Circle"
      description="Hear what our early adopters are saying about the future of social."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "1M+",
          title: "Active Drops",
          items: [
            "Shared in 24h",
            "Global reach",
          ],
        },
        {
          id: "m2",
          value: "99%",
          title: "Authenticity",
          items: [
            "Real moments",
            "Zero edits",
          ],
        },
        {
          id: "m3",
          value: "500K+",
          title: "Circles Created",
          items: [
            "Connected globally",
            "Growing daily",
          ],
        },
      ]}
      title="Viral Reach"
      description="The numbers behind the movement."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Can I upload from my gallery?",
          content: "Absolutely not. NOWZONE is real-time only.",
        },
        {
          id: "q2",
          title: "How does monetization work?",
          content: "Through premium creator circles and digital collectibles.",
        },
        {
          id: "q3",
          title: "Is the platform secure?",
          content: "We use next-gen encryption and AI moderation.",
        },
      ]}
      sideTitle="Questions"
      sideDescription="Everything you need to know."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      title="NOWZONE Insights"
      description="Stories from the future of social."
      blogs={[
        {
          id: "b1",
          category: "Culture",
          title: "The End of Staged Content",
          excerpt: "Why reality is the new luxury.",
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139324.jpg",
          authorName: "CEO",
          authorAvatar: "http://img.b2bpic.net/free-photo/interior-portrait-handsome-man-vaporwave-style_23-2148950798.jpg",
          date: "Oct 2023",
        },
        {
          id: "b2",
          category: "Tech",
          title: "Building the Social Universe",
          excerpt: "Behind the scenes of our stack.",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-training-innovation-concept-with-futuristic-interface-screens_1134-352.jpg",
          authorName: "CTO",
          authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-smiley-tattoo-artist-indoors_23-2149445991.jpg",
          date: "Oct 2023",
        },
        {
          id: "b3",
          category: "Creator",
          title: "Monetizing Authenticity",
          excerpt: "How to leverage your circle.",
          imageSrc: "http://img.b2bpic.net/free-photo/computer-scientist-wearing-vr-headset-interacting-with-ai-visualization_482257-91075.jpg",
          authorName: "Lead",
          authorAvatar: "http://img.b2bpic.net/free-photo/close-up-hacker-secret-hideout-bypassing-firewalls-launching-ddos-attacks-websites-rogue_482257-135963.jpg",
          date: "Oct 2023",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      title="Join the Movement"
      description="Be among the first to enter the NOWZONE."
      imageSrc="http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139314.jpg"
      mediaAnimation="slide-up"
      buttonText="Access Signal"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="NOWZONE"
      columns={[
        {
          title: "NOWZONE",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Signal",
              href: "#",
            },
            {
              label: "Circles",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
