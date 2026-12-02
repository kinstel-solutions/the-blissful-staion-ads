import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { AlexButton } from "@/components/ui/AlexButton";
import { CheckCircle2, MapPin, Globe } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Swatantra Kumar | Clinical Psychologist in Lucknow | The Blissful Station",
  description:
    "Consult Swatantra Kumar, RCI-registered Clinical Psychologist and Founder at The Blissful Station in Lucknow. Compassionate, evidence-based therapy for anxiety, depression, and personal growth.",
  keywords: [
    "Swatantra Kumar",
    "Swatantra Kumar Psychologist",
    "Swatantra Kumar Lucknow",
    "Clinical Psychologist Lucknow",
    "Psychologist in Lucknow",
    "The Blissful Station",
  ],
  alternates: {
    canonical: "https://www.theblissfulstation.com/our-expert-psychologist",
  },
  openGraph: {
    title: "Swatantra Kumar | Clinical Psychologist in Lucknow",
    description:
      "Consult Swatantra Kumar, RCI-registered Clinical Psychologist and Founder at The Blissful Station. Evidence-based, compassionate psychological care in Lucknow.",
    url: "https://www.theblissfulstation.com/our-expert-psychologist",
    siteName: "The Blissful Station",
    type: "profile",
    images: [
      {
        url: "https://www.theblissfulstation.com/new_Images/tbs_clinician.jpeg",
        width: 800,
        height: 1000,
        alt: "Swatantra Kumar - Clinical Psychologist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Swatantra Kumar | Clinical Psychologist in Lucknow",
    description:
      "RCI-registered Clinical Psychologist & Founder at The Blissful Station, Lucknow.",
    images: [
      "https://www.theblissfulstation.com/new_Images/tbs_clinician.jpeg",
    ],
  },
};

const psychologistSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id":
        "https://www.theblissfulstation.com/our-expert-psychologist#swatantra-kumar",
      name: "Swatantra Kumar",
      jobTitle: "Founder & Clinical Psychologist",
      description:
        "RCI-registered Clinical Psychologist providing evidence-based, compassionate psychological care for anxiety, depression, trauma, and personal growth in Lucknow.",
      image: "https://www.theblissfulstation.com/new_Images/tbs_clinician.jpeg",
      url: "https://www.theblissfulstation.com/our-expert-psychologist",
      worksFor: {
        "@type": "MedicalBusiness",
        name: "The Blissful Station",
        url: "https://www.theblissfulstation.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "2/536, Vikalp Khand, Gomti Nagar",
          addressLocality: "Lucknow",
          addressRegion: "UP",
          postalCode: "226010",
          addressCountry: "IN",
        },
      },
      knowsAbout: [
        "Clinical Psychology",
        "Cognitive Behavioral Therapy (CBT)",
        "Acceptance and Commitment Therapy (ACT)",
        "Trauma-Informed Therapy",
        "Anxiety & Depression Treatment",
      ],
    },
    {
      "@type": "Person",
      "@id":
        "https://www.theblissfulstation.com/our-expert-psychologist#sanghmitra",
      name: "Sanghmitra",
      jobTitle: "Clinical Psychologist",
      description:
        "RCI-registered Clinical Psychologist with M.Phil in Clinical Psychology specializing in Narrative Therapy, CBT, DBT, ACT, and psychological assessments.",
      image: "https://www.theblissfulstation.com/assets/sanghmitra.webp",
      url: "https://www.theblissfulstation.com/our-expert-psychologist",
      worksFor: {
        "@type": "MedicalBusiness",
        name: "The Blissful Station",
        url: "https://www.theblissfulstation.com",
      },
    },
  ],
};

export default function ExpertPsychologistPage() {
  const expertise = [
    "Client Centred Therapy",
    "CBT & ACT-based Interventions",
    "Trauma-informed Therapy",
    "Queer-affirmative Therapy",
    "Behaviour Therapy for children",
    "Relationship and Family Therapy",
    "Personal Growth and Skill Building",
    "Anxiety & Stress management",
    "Depression & Mood related Concerns",
    "Adjustment Difficulties",
    "Self-esteem and Confidence issues",
    "Chronic & Terminal Illnesses",
    "Substance Use & Dependence",
  ];

  return (
    <main className="pt-16 md:pt-32 pb-10 md:pb-20 bg-[var(--bg-color)] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(psychologistSchema) }}
      />
      <div className="container mx-auto px-6 md:px-8 max-w-[1100px]">
        {/* Page Heading */}
        <div className="text-center max-w-[800px] mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center bg-[#E8F5E9] text-[var(--primary)] text-[11px] font-bold tracking-[1.5px] px-4 py-1.5 rounded-full uppercase mb-4 font-outfit">
            CLINICAL EXCELLENCE & COMPASSION
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-cormorant font-medium text-[var(--text-dark)] mb-4 leading-tight">
            Meet Our{" "}
            <span className="italic simmer-text">Expert Psychologists</span>
          </h1>
          <p className="text-lg text-[var(--text-light)] leading-relaxed">
            RCI-registered clinicians providing ethical, scientific, and
            compassionate psychological care tailored to your unique journey.
          </p>
        </div>

        {/* Clinician 1: Swatantra Kumar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 md:mb-28">
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-[30px] overflow-hidden border-8 border-white shadow-2xl rotate-[-2deg] transition-transform hover:rotate-0 duration-500">
              <Image
                src="/new_Images/tbs_clinician.jpeg"
                alt="Swatantra Kumar - Clinical Psychologist"
                width={800}
                height={1000}
                sizes="(max-width: 1024px) 100vw, 440px"
                className="w-full h-auto object-cover aspect-[4/5]"
                preload
                fetchPriority="high"
                quality={70}
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[var(--accent)] opacity-20 rounded-full -z-0"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-[var(--primary)] opacity-10 rounded-full -z-0"></div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center bg-[#E8F5E9] text-[var(--primary)] text-[12px] font-bold tracking-[1.2px] px-3 py-1 rounded-full uppercase mb-2 font-outfit">
              Founder & Clinical Psychologist
            </div>
            <h2 className="text-4xl md:text-6xl font-cormorant font-medium text-[var(--text-dark)] mb-4 leading-tight">
              Hello, I&apos;m <br />
              <span className="italic simmer-text">Swatantra Kumar</span>
            </h2>
            <p className="text-xl text-[var(--primary)] font-medium mb-6 font-cormorant tracking-wide">
              Registered Clinical Psychologist (RCI)
            </p>
            <p className="text-lg text-[var(--text-light)] mb-8 leading-relaxed max-w-[600px]">
              With my practice, I&apos;ve created a space dedicated to helping
              people express, connect, understand, and transform themselves. In
              a world of quick fixes, my approach blends evidence-based
              scientific practices with empathetic care.
            </p>

            <AlexButton
              href="https://mindstel.com/therapist/b03d9a57-c7b5-451d-8510-0ed0fb9b3a97"
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              className="shadow-xl">
              Schedule My Appointment
            </AlexButton>
          </div>
        </div>

        {/* Clinician 2: Sanghmitra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16 md:mb-28">
          {/* Info: Left on Desktop (lg:order-1), Below Image on Mobile (order-2) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center bg-[#E8F5E9] text-[var(--primary)] text-[12px] font-bold tracking-[1.2px] px-3 py-1 rounded-full uppercase font-outfit">
                Clinical Psychologist
              </span>
              <span className="inline-flex items-center bg-[var(--secondary)] text-[var(--primary)] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                RCI Registered
              </span>
              <span className="inline-flex items-center bg-gray-100 text-[var(--text-dark)] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                Experience: 2 Years
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-cormorant font-medium text-[var(--text-dark)] mb-4 leading-tight">
              Hello, I&apos;m <br />
              <span className="italic simmer-text">Sanghmitra</span>
            </h2>
            <p className="text-xl text-[var(--primary)] font-medium mb-6 font-cormorant tracking-wide">
              Clinical Psychologist | M.Phil. in Clinical Psychology
            </p>

            <p className="text-lg text-[var(--text-light)] mb-4 leading-relaxed max-w-[600px]">
              Sanghmitra is a Clinical Psychologist who works with depression,
              anxiety, self-image concerns, substance use, career-related
              concerns, and life stressors. She also conducts psychological
              assessments, including intelligence, neuropsychological, and
              projective assessments, and provides psychoeducation.
            </p>

            <p className="text-base md:text-lg text-[var(--text-light)] mb-6 leading-relaxed max-w-[600px]">
              Her approach is integrative, drawing from{" "}
              <strong>Narrative Therapy</strong>, <strong>CBT</strong>,{" "}
              <strong>DBT</strong>, and <strong>ACT</strong>. She works
              collaboratively and compassionately, helping clients understand
              their experiences, develop practical coping skills, regulate
              emotions, and build meaningful change.
            </p>

            {/* Quote Card */}
            <div className="bg-white/80 backdrop-blur-sm border-l-4 border-[var(--primary)] p-4 rounded-r-2xl mb-6 shadow-xs max-w-[600px]">
              <p className="font-cormorant text-lg italic text-[var(--text-dark)] mb-1">
                “The person is not the problem; the problem is the problem.”
              </p>
              <div className="flex justify-between items-center text-xs text-[var(--primary)] font-medium">
                <span>— Michael White</span>
                <span className="italic">
                  Perspective creates a difference.
                </span>
              </div>
            </div>

            {/* Specialized Areas Chips */}
            <div className="flex flex-wrap gap-2 mb-8 max-w-[600px]">
              {[
                "Narrative Therapy",
                "CBT & DBT",
                "ACT",
                "Psychological Assessments",
                "Depression & Anxiety",
                "Self-Image & Stress",
                "Psychoeducation",
              ].map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-white border border-[var(--glass-border)] text-[var(--primary)] text-xs font-medium px-3 py-1 rounded-lg shadow-xs">
                  {tag}
                </span>
              ))}
            </div>

            <AlexButton
              href="https://mindstel.com/therapist/d8675d47-892f-475c-871f-7f588ad5efe8"
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              className="shadow-xl">
              Schedule My Appointment
            </AlexButton>
          </div>

          {/* Image: Right on Desktop (lg:order-2), Top on Mobile (order-1) */}
          <div className="lg:col-span-5 relative order-1 lg:order-2">
            <div className="relative z-10 rounded-[30px] overflow-hidden border-8 border-white shadow-2xl rotate-[2deg] transition-transform hover:rotate-0 duration-500">
              <Image
                src="/assets/sanghmitra.webp"
                alt="Sanghmitra - Clinical Psychologist"
                width={825}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 440px"
                className="w-full h-auto object-cover aspect-[4/5] object-top"
                quality={70}
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[var(--secondary)] opacity-40 rounded-full -z-0"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-[var(--primary)] opacity-10 rounded-full -z-0"></div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="bg-white rounded-[40px] p-6 md:p-16 shadow-xl border border-[var(--glass-border)] mb-10 md:mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--secondary)] opacity-30 rounded-full translate-x-1/2 -translate-y-1/2 -z-0"></div>
          <div className="relative z-10 text-center max-w-[800px] mx-auto">
            <span className="text-[var(--primary)] font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl font-cormorant font-medium text-[var(--text-dark)] mb-4 md:mb-8 italic">
              &ldquo;For those who value therapy the way it is meant to be:
              Ethical, Focused, and Transformative&rdquo;
            </h2>
            <p className="text-lg text-[var(--text-light)]">
              I believe in helping clients discover their story, find real
              growth, and build true resilience through scientifically proven
              therapeutic modalities.
            </p>
          </div>
        </div>

        {/* Expertise Section */}
        <div className="mb-10 md:mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-cormorant font-medium text-[var(--primary)] mb-4">
              Professional Expertise
            </h2>
            <p className="text-[var(--text-light)] max-w-[700px] mx-auto">
              With over 2 years of experience working with adolescents, adults,
              children, couples, and families, my areas of specialized care
              include:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertise.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 bg-white p-6 rounded-2xl border border-[var(--glass-border)] hover:border-[var(--primary)] transition-all duration-300 group">
                <CheckCircle2 className="w-6 h-6 text-[var(--primary)] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-[var(--text-dark)] font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Section - Full Bleed Horizontal Carousel */}
      <div className="mb-12 md:mb-24 w-full">
        <div className="text-center mb-6 md:mb-12 px-6">
          <h2 className="text-3xl md:text-4xl font-cormorant font-medium text-[var(--primary)] mb-4">
            Our Clinical Setting
          </h2>
          <p className="text-[var(--text-light)] max-w-[700px] mx-auto leading-relaxed">
            We provide a safe, ethical, and calm environment designed to help
            you feel comfortable during your healing journey.
          </p>
        </div>

        <div className="flex overflow-hidden pb-6 md:pb-12 w-full group">
          <div className="flex w-max animate-marquee hover:pause">
            {[
              { src: "/new_Images/tbs_entrance.jpeg", alt: "Entrance" },
              {
                src: "/new_Images/tbs_reception-2.jpeg",
                alt: "Reception Area",
              },
              {
                src: "/new_Images/tbs_office-area.jpeg",
                alt: "Clinical Office Space",
              },
              { src: "/assets/therapy-room-wide.jpg", alt: "Therapy Room" },
              { src: "/new_Images/tbs_clinician.jpeg", alt: "Our Clinician" },
              {
                src: "/assets/sanghmitra.webp",
                alt: "Sanghmitra - Clinical Psychologist",
              },
              {
                src: "/new_Images/tbs_clinician-certificate.jpeg",
                alt: "Certification",
              },
              // Duplicate for continuous marquee effect
              { src: "/new_Images/tbs_entrance.jpeg", alt: "Entrance" },
              {
                src: "/new_Images/tbs_reception-2.jpeg",
                alt: "Reception Area",
              },
              {
                src: "/new_Images/tbs_office-area.jpeg",
                alt: "Clinical Office Space",
              },
              { src: "/new_Images/tbs_therapy-room.jpeg", alt: "Therapy Room" },
              { src: "/new_Images/tbs_clinician.jpeg", alt: "Our Clinician" },
              {
                src: "/assets/sanghmitra.webp",
                alt: "Sanghmitra - Clinical Psychologist",
              },
              {
                src: "/new_Images/tbs_clinician-certificate.jpeg",
                alt: "Certification",
              },
            ].map((img, idx) => (
              <div
                key={idx}
                className="shrink-0 w-[95vw] md:w-[35vw] lg:w-[35vw] px-2 md:px-4">
                <div className="w-full h-full group/card relative overflow-hidden rounded-[30px] border border-[var(--glass-border)] shadow-xl aspect-[16/16] md:aspect-[21/14] bg-gray-100 cursor-default">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 95vw, 35vw"
                    className="object-cover transition-transform duration-1000 group-hover/card:scale-105"
                    draggable="false"
                    quality={70}
                    fetchPriority="low"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(33,77,62,0.9)] via-[rgba(33,77,62,0.2)] to-transparent opacity-80 md:opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 flex items-end p-8 md:p-14">
                    <span className="text-white font-cormorant text-2xl md:text-3xl font-medium tracking-wide drop-shadow-md transform translate-y-4 group-hover/card:translate-y-0 transition-transform duration-500">
                      {img.alt}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-8 max-w-[1100px]">
        {/* Location & Accessibility */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <div className="inline-flex items-center bg-[#E8F5E9] text-[var(--primary)] text-[12px] font-bold tracking-[1.5px] px-6 py-2 rounded-full uppercase font-outfit">
            50% Off First Session
          </div>
          <div className="inline-flex items-center bg-[#E8F5E9] text-[var(--primary)] text-[12px] font-bold tracking-[1.5px] px-6 py-2 rounded-full uppercase font-outfit">
            Student & Special Discounts
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          <div className="bg-[var(--primary)] text-white p-6 md:p-10 rounded-[35px] shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <MapPin size={100} />
            </div>
            <h3 className="text-2xl font-cormorant font-semibold mb-6">
              Offline Care
            </h3>
            <p className="mb-4 text-white/80">
              Visit us at our clinic for in-person sessions:
            </p>
            <p className="text-lg font-medium leading-relaxed">
              The Blissful Station – Mental Health Services
              <br />
              2/536, Vikalp Khand, Gomti Nagar,
              <br />
              Lucknow, UP 226010
            </p>
          </div>
          <div className="bg-white text-[var(--text-dark)] p-6 md:p-10 rounded-[35px] shadow-lg border border-[var(--glass-border)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 text-[var(--primary)] group-hover:scale-110 transition-transform">
              <Globe size={100} />
            </div>
            <h3 className="text-2xl font-cormorant font-semibold text-[var(--primary)] mb-6">
              Online Consultation
            </h3>
            <p className="mb-4 text-[var(--text-light)]">
              We provide secure virtual therapy sessions via:
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="px-4 py-2 bg-[var(--secondary)] rounded-xl text-[var(--primary)] font-bold text-sm">
                Mindstel — Personalised Therapy Platform
              </div>
            </div>
            <p className="mt-6 text-[var(--text-light)] italic">
              Seamless care from the comfort of your home.
            </p>
            <div className="mt-6">
              <AlexButton
                href="https://mindstel.com/discover"
                target="_blank"
                rel="noopener noreferrer"
                size="md"
                className="shadow-lg hover:shadow-xl">
                Choose from 21+ Expert Therapists
              </AlexButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
