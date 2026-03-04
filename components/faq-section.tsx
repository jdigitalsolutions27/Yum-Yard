import { faqs } from "@/data/faqs";
import { Section } from "@/components/section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FAQSection() {
  return (
    <Section>
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary">FAQs</p>
        <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Everything guests usually ask before ordering or booking.</h2>
      </div>

      <Accordion className="grid gap-4" collapsible type="single">
        {faqs.map((faq, index) => (
          <AccordionItem key={faq.question} value={`faq-${index}`}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
