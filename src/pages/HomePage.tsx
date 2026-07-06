import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import AboutPartner from '@/components/sections/about/AboutPartner';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesDetailedCards from '@/components/sections/features/FeaturesDetailedCards';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroSplitMediaGrid from '@/components/sections/hero/HeroSplitMediaGrid';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import PricingMediaCards from '@/components/sections/pricing/PricingMediaCards';
import TestimonialQuoteCards from '@/components/sections/testimonial/TestimonialQuoteCards';
import { BarChart, Globe, Headphones, Monitor, Settings, Smile, Star, TrendingUp, Users } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitMediaGrid
      tag="Marketing Systems for Contractors"
      title="Helping Local Contractors Generate More Qualified Leads."
      description="We build high-converting websites and run Meta advertising campaigns that help contractors book more estimates, close more jobs, and grow their business."
      primaryButton={{
        text: "Book a Free Strategy Call",
        href: "https://calendly.com/chrisglenn171/30min?back=1&month=2026-07",
      }}
      secondaryButton={{
        text: "View Our Services",
        href: "#services",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-general-manager-using-green-screen-evaluating-performance-metrics_482257-124506.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-laptop-screen-with-enterprise-resource-planning-showing-moving-charts-growing-turnover-busy-startup-office-selective-focus-portable-computer-with-business-mangement-software_482257-51766.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="partner" data-section="partner" className="w-content-width mx-auto py-24">
    <SectionErrorBoundary name="partner">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <AboutPartner />
        <img 
          src="https://storage.googleapis.com/webild/users/user_3FSyXKrS11KDmH0O5dc942jWKa0/uploaded-1783379943981-h5rsrzxw.png" 
          alt="Partner" 
          className="w-full rounded-2xl shadow-2xl object-cover aspect-square lg:aspect-[4/5]"
        />
      </div>
    </SectionErrorBoundary>
  </div>

  <div id="trust" data-section="trust">
    <SectionErrorBoundary name="trust">
          <AboutFeaturesSplit
      tag="Expertise"
      title="Trusted Marketing Solutions Built for Contractors"
      description="Feltron Growth Co. specializes in results-driven marketing systems that turn browsers into booked estimates."
      items={[
        {
          icon: Monitor,
          title: "High-Converting Websites",
          description: "Beautiful designs that convert traffic.",
        },
        {
          icon: Star,
          title: "Meta Advertising",
          description: "Precise targeting on Facebook & Instagram.",
        },
        {
          icon: TrendingUp,
          title: "Lead Generation",
          description: "Consistent estimate requests monthly.",
        },
        {
          icon: BarChart,
          title: "Transparent Reporting",
          description: "Know exactly where your money goes.",
        },
        {
          icon: Settings,
          title: "Ongoing Optimization",
          description: "Constantly improving campaign results.",
        },
        {
          icon: Headphones,
          title: "Dedicated Support",
          description: "Always here to help you grow.",
        },
      ]}
      textAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/workmates-having-discussion-about-business-project-using-laptop-papers-with-data-charts-design-marketing-strategy-man-woman-working-development-startup-organization_482257-27376.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingMediaCards
      tag="Flagship Offer"
      title="The Feltron Growth Package"
      description="A comprehensive growth system for scaling local contractors."
      plans={[
        {
          tag: "Most Popular",
          price: "Custom",
          period: "/month",
          features: [
            "Professional Website Design",
            "Facebook Business Setup",
            "Instagram Business Setup",
            "Meta Lead Generation Campaigns",
            "Landing Pages",
            "Monthly Ad Management",
            "Monthly Performance Reports",
            "Ongoing Optimization",
          ],
          primaryButton: {
            text: "Schedule Strategy Call",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/entrepreneur-woman-analyzing-company-statistics-typing-marketing-strategy-laptop-computer-working-startup-office-executive-manager-brainstorming-ideas-planning-business-collaboration_482257-34997.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesDetailedCards
      tag="Why Us"
      title="We Don't Just Build Websites. We Build Growth Systems."
      description="We specialize in predictable lead flow, not just aesthetic updates."
      items={[
        {
          title: "Professional Websites",
          description: "Websites built for speed and conversion, designed to make your company look the part.",
          tags: [
            "Conversion",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/pregnant-woman-using-laptop-desk_482257-119457.jpg",
        },
        {
          title: "Meta Advertising",
          description: "Target homeowners in your local service area who are ready to hire today.",
          tags: [
            "LeadGen",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241207.jpg",
        },
        {
          title: "Lead Generation",
          description: "Stop relying on referrals alone; build a consistent pipeline of estimates.",
          tags: [
            "Growth",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/blurry-people-working-office_23-2149345283.jpg",
        },
        {
          title: "Transparent Reporting",
          description: "Monthly performance reports that show actual revenue and job outcomes.",
          tags: [
            "Insights",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/man-using-digital-tablet_53876-119721.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="industries" data-section="industries">
    <SectionErrorBoundary name="industries">
          <FeaturesRevealCardsBento
      tag="Targeted Marketing"
      title="Industries We Serve"
      description="Contractor-specific marketing plans built for your unique service needs."
      items={[
        {
          title: "Painting",
          description: "Interior and exterior painting lead generation systems.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/worker-examines-phone-with-greenscreen_482257-76605.jpg",
        },
        {
          title: "Roofing",
          description: "Emergency leak repairs and full replacement campaigns.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/warehouse-associate-fulfilling-purchases_482257-75289.jpg",
        },
        {
          title: "Concrete",
          description: "Driveway, patio, and foundation lead targeting.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/architect-designer-engineer-creative-occupation-expertise-concept_53876-124258.jpg",
        },
        {
          title: "Landscaping",
          description: "Seasonal and maintenance contract generation.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/hands-young-pretty-woman-sitting-table-black-shirt-working-laptop-co-working-office_285396-2404.jpg",
        },
        {
          title: "HVAC",
          description: "Heating and cooling installation focus.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345408.jpg",
        },
        {
          title: "Remodeling",
          description: "High-value kitchen and bath renovation lead capture.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-woman-working-laptop_23-2150132206.jpg",
        },
        {
          title: "Other Trades",
          description: "Custom marketing systems for specialty trade businesses.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-shot-tablet-with-active-smart-home-application-holded-by-man_482257-7528.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsIconCards
      tag="Results"
      title="Data-Driven Success"
      description="Metrics that matter for your business growth."
      metrics={[
        {
          icon: Users,
          title: "Qualified Leads",
          value: "300+",
        },
        {
          icon: Globe,
          title: "Websites Built",
          value: "20+",
        },
        {
          icon: Smile,
          title: "Client Satisfaction",
          value: "95%",
        },
        {
          icon: TrendingUp,
          title: "Avg Lead Growth",
          value: "4x",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialQuoteCards
      tag="Client Stories"
      title="What Our Clients Say"
      description="Transforming contractor businesses one lead at a time."
      testimonials={[
        {
          name: "John Doe",
          role: "Owner, Doe Painting",
          quote: "Feltron transformed our business. We went from struggling to book work to needing a waitlist.",
          imageSrc: "http://img.b2bpic.net/free-photo/architect-giving-hand-shake_23-2148242932.jpg",
        },
        {
          name: "Jane Smith",
          role: "Director, Smith Roofing",
          quote: "Finally, a marketing team that understands the contracting industry. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-smiling-kitchen_107420-12357.jpg",
        },
        {
          name: "Mike Johnson",
          role: "CEO, Johnson Concrete",
          quote: "The lead quality we receive from our campaigns is head and shoulders above anyone else.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-architect-with-helmet-plan_23-2147702532.jpg",
        },
        {
          name: "Sarah Miller",
          role: "Owner, Miller Landscaping",
          quote: "Professional, easy to work with, and the results are undeniable. Growth was 4x what we projected.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-with-safety-vest-smiling_23-2148269285.jpg",
        },
        {
          name: "David Wilson",
          role: "Director, Wilson HVAC",
          quote: "Their systems work exactly as advertised. We are booking more estimates than ever before.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-confident-manager-cafeteria_1098-20954.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="Common Questions"
      title="Frequently Asked Questions"
      description="Answers to help you decide if we're the right growth partner for your contracting business."
      items={[
        {
          question: "How much does a website cost?",
          answer: "Every project is customized for your specific business size and growth goals. Schedule a call to discuss.",
        },
        {
          question: "How much should I spend on Facebook Ads?",
          answer: "We'll build a strategy that scales with you, allowing for comfortable growth and high ROI.",
        },
        {
          question: "How quickly will I see results?",
          answer: "Most of our clients see an increase in estimate inquiries within the first 30 days of launch.",
        },
        {
          question: "Do I own my website?",
          answer: "Absolutely. You retain 100% ownership of your website and all its assets.",
        },
        {
          question: "Can I cancel anytime?",
          answer: "We work on a performance-first model. Our focus is on long-term growth and satisfaction.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/female-manager-focusing-her-laptop_482257-120235.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Ready to Grow?"
      text="Let's build a marketing system that consistently brings qualified customers to your business."
      primaryButton={{
        text: "Book Free Strategy Call",
        href: "https://calendly.com/chrisglenn171/30min?back=1&month=2026-07",
      }}
      secondaryButton={{
        text: "Get Started",
        href: "#",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}