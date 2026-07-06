import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function AboutPartner() {
  return (
    <section aria-label="About Partner" className="">
      <div className="flex flex-col md:flex-row items-center w-content-width mx-auto">
        <div className="w-full md:w-1/2">
          <div className="flex flex-col items-start gap-3">
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
              <p>Meet Your Partner</p>
            </div>
            <TextAnimation
              text="Hi, I'm Christopher..."
              variant="slide-up"
              gradientText={true}
              tag="h2"
              className="text-5xl md:text-6xl leading-[1.15] font-semibold text-balance"
            />
            <TextAnimation
              text="I help local contractors generate more qualified leads and grow their businesses with proven marketing systems."
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="text-lg md:text-xl leading-snug text-balance"
            />
          </div>
        </div>
        <ScrollReveal variant="fade" delay={0.2} className="w-full md:w-1/2">
          <div className="h-80 md:h-[55vh] p-2 xl:p-3 2xl:p-4 card rounded overflow-hidden">
            <ImageOrVideo imageSrc="" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}