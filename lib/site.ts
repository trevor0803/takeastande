export const site = {
  name: "ST.AN.DE",
  brand: "#takeastande",
  longName: "Stress Anxiety Depression Awareness Inc.",
  tagline: "Take a st.an.de to help us end the stigma of mental health conditions.",
  email: "info@takeastande.org",
  phone: "1-866-920-2860",
  url: "https://takeastande.org",
};

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Learn More",
    href: "/learn-more",
    children: [
      { label: "Stress", href: "/learn-more/stress" },
      { label: "Anxiety", href: "/learn-more/anxiety" },
      { label: "Depression", href: "/learn-more/depression" },
      { label: "Autism Awareness", href: "/learn-more/autism-awareness" },
      { label: "Postpartum Depression", href: "/learn-more/postpartum-depression" },
      {
        label: "Post Traumatic Stress Disorder",
        href: "/learn-more/post-traumatic-stress-disorder",
      },
    ],
  },
  {
    label: "Wellness Options & Support",
    href: "/wellness-options-support",
    children: [
      {
        label: "Finding The Right Options",
        href: "/wellness-options-support/finding-the-right-options",
      },
      {
        label: "Steps To Recovery",
        href: "/wellness-options-support/steps-to-recovery",
      },
      {
        label: "Living With A Mental Health Condition",
        href: "/wellness-options-support/living-with-a-mental-health-condition",
      },
    ],
  },
  { label: "Donate", href: "/donate" },
  { label: "Contact ST.AN.DE", href: "/contact-us" },
];

export const footerLinks: NavChild[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Donation & Refund Policy", href: "/donation-refund-policy" },
  { label: "Autism Awareness", href: "/learn-more/autism-awareness" },
];
