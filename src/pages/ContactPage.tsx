import { useState, type FormEvent } from "react";
import { PageHeader } from "@/components/PageHeader";
import { SampleNote } from "@/components/SampleNote";
import { Seo } from "@/components/Seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { faq, faqIntro } from "@/content/faq";
import { pageMeta } from "@/content/site";

const comingSoon =
  "Coming soon. This form stays in the browser and does not send anything.";

export function ContactPage() {
  const [notice, setNotice] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setNotice(comingSoon);
  }

  return (
    <>
      <Seo
        title={pageMeta.contact.title}
        description={pageMeta.contact.description}
      />
      <PageHeader
        eyebrow="Sample copy"
        title="Contact"
        lede="A note for later. The form is not connected to anything, and this site does not list an email address or a phone number."
        headingId="contact-heading"
      />

      <form
        className="mt-10 max-w-xl space-y-5"
        onSubmit={onSubmit}
        noValidate
      >
        <div className="space-y-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input id="contact-name" name="name" autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea id="contact-message" name="message" rows={5} />
        </div>
        <Button type="submit">Submit</Button>
        <p role="status" aria-live="polite" className="text-sm text-warm">
          {notice ?? "Nothing is sent when you submit."}
        </p>
      </form>

      <section aria-labelledby="faq-heading" className="mt-16 max-w-3xl md:mt-24">
        <h2 id="faq-heading">{faqIntro.title}</h2>
        <p className="mt-3 text-muted-foreground">{faqIntro.lede}</p>
        <Accordion type="single" collapsible className="mt-6">
          {faq.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <p>{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <SampleNote />
    </>
  );
}
