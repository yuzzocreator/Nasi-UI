import { ComponentPreviewStrip } from "@/components/component-preview";
import { ComponentsShowcase } from "@/components/components-showcase";
import { CtaSection } from "@/components/cta-section";
import { FeatureSection } from "@/components/feature-section";
import { Hero } from "@/components/hero";
import { TemplatesTeaser } from "@/components/templates-teaser";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ComponentPreviewStrip />
      <FeatureSection />
      <ComponentsShowcase />
      <TemplatesTeaser />
      <CtaSection />
    </>
  );
}
