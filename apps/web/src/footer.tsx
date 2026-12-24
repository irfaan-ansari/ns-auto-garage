import { ContactActions, phoneLink } from "./contact";
import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  MapPin,
  PhoneCall,
  Check,
} from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Input } from "@workspace/ui/components/input";
import { Separator } from "@workspace/ui/components/separator";
import { services } from "./services";

function WorkshopMap() {
  return (
    <section
      aria-labelledby="workshop-location"
      className="workshop-map grid items-center gap-7 overflow-hidden bg-[#191919] px-[4vw] py-10 text-white md:grid-cols-[2fr_3fr] lg:gap-[5vw] lg:px-[5.6vw] lg:py-16"
    >
      <div className="grid justify-items-start gap-5">
        <p className="flex items-center gap-2 font-condensed text-base font-bold uppercase tracking-widest text-highlight">
          <MapPin size={18} /> Vashi, Navi Mumbai
        </p>
        <h2
          id="workshop-location"
          className="font-display text-4xl uppercase md:text-[4vw]"
        >
          Find the garage
        </h2>
        <address className="leading-7 text-neutral-300 not-italic">
          Shop No. 1, Plot No. 109, near J.K. Motors
          <br />
          Sector 19C, APMC Market 1, Vashi
          <br />
          Navi Mumbai, Maharashtra 400703
        </address>
        <Button
          asChild
          className="h-13 px-6 font-condensed text-lg font-bold uppercase text-primary-foreground"
        >
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=19.0806716,73.0059258"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <ArrowUpRight />
          </a>
        </Button>
      </div>
      <iframe
        title="NS Auto Garage, Sector 19C, Vashi, Navi Mumbai"
        src="https://www.google.com/maps?cid=8484585907014585062&output=embed&z=16"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full border-0 md:h-96 lg:h-104"
      />
    </section>
  );
}

export function GarageFooter({
  brand,
  listing,
  onConsult,
  onBook,
}: {
  brand: ReactNode;
  listing: string;
  onConsult: () => void;
  onBook: () => void;
}) {
  const [copy, setCopy] = useState<"idle" | "done" | "manual">("idle");

  async function copyLocation() {
    try {
      await navigator.clipboard.writeText(listing);
      setCopy("done");
    } catch {
      setCopy("manual");
    }
  }

  return (
    <footer id="contact" className="bg-[#faf9f6]">
      <WorkshopMap />
      <section className="flex flex-wrap items-center justify-between relative isolate overflow-hidden gap-5 bg-primary before:absolute before:-z-10 before:inset-y-0 before:right-[25%] before:w-[12%] before:skew-x-[-24deg] before:bg-[repeating-linear-gradient(90deg,#ffffff25_0_18%,transparent_18%_26%)] px-[4vw] lg:px-[5.6vw] py-10 text-primary-foreground">
        <h2 className="font-display text-4xl uppercase md:text-[4vw]">
          Need help choosing?
        </h2>
        <ContactActions onConsult={onConsult} />
      </section>
      <div className="grid gap-10 px-[4vw] lg:px-[5.6vw] py-12 lg:grid-cols-4">
        <section
          aria-label="About NS Auto Garage"
          className="flex max-w-sm flex-col items-start gap-4"
        >
          {brand}
          <p className="text-sm leading-6 text-muted-foreground">
            Our workshop in Vashi, Navi Mumbai handles routine servicing,
            diagnostics and repairs. We explain what we find and agree on costs
            with you before work begins.
          </p>
          <div className="group flex w-full items-start gap-3 border-y py-4">
            <span className="grid size-10 shrink-0 place-items-center bg-primary text-primary-foreground transition-colors group-hover:bg-foreground group-hover:text-white">
              <PhoneCall size={19} />
            </span>
            <span className="grid gap-1 font-condensed font-bold leading-none">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Call the workshop
              </span>
              <a
                href={phoneLink}
                className="text-2xl tracking-wide hover:text-primary"
              >
                +91 81087 68996
              </a>
              <a
                href="tel:+919588280492"
                className="text-2xl tracking-wide hover:text-primary"
              >
                +91 95882 80492
              </a>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <a
              href={listing}
              className="inline-flex min-h-9 items-center gap-1 font-semibold hover:underline"
            >
              Google Maps <ArrowUpRight size={16} className="text-primary" />
            </a>
            <Button
              variant="ghost"
              className="gap-1 text-muted-foreground has-[>svg]:px-0 hover:bg-transparent hover:underline"
              onClick={copyLocation}
              aria-live="polite"
            >
              {copy === "done" ? <Check size={16} /> : <Copy size={16} />}
              {copy === "done" ? "Link copied" : "Copy map link"}
            </Button>
          </div>
          {copy === "manual" && (
            <Input
              aria-label="Location link to copy"
              readOnly
              value={listing}
              onFocus={(e) => e.target.select()}
            />
          )}
        </section>
        <section className="lg:col-span-2">
          <h3 className="mb-3 font-condensed text-xl uppercase text-foreground">
            Our services
          </h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {services.map(({ slug, title }) => (
              <li key={slug}>
                <Link
                  className="text-sm text-muted-foreground hover:text-primary hover:underline"
                  to="/services/$slug"
                  params={{ slug }}
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-3 text-sm text-muted-foreground">
          <h3 className="mb-3 font-condensed text-xl uppercase text-foreground">
            Explore
          </h3>
          <Link to="/">Home</Link>
          <Link to="/about">About the garage</Link>
          <Link to="/" hash="process">
            How it works
          </Link>
          <Link to="/services">All services</Link>
          <Link to="/brands">Brands</Link>
          <Link to="/packages">Packages</Link>
          <button
            type="button"
            onClick={onBook}
            className="cursor-pointer self-start font-semibold text-foreground hover:underline"
          >
            Book service
          </button>
          <Accordion type="single" collapsible>
            <AccordionItem value="help">
              <AccordionTrigger>Booking help</AccordionTrigger>
              <AccordionContent>
                <p className="text-sm leading-6 text-muted-foreground">
                  Enter your details and continue to WhatsApp. Review the
                  message and tap Send. The garage will confirm a time with you.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
      <Separator />
      <div className="flex flex-wrap items-center justify-between gap-3 px-[4vw] lg:px-[5.6vw] py-5 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} N.S. Auto Garage</div>
        <Button variant="ghost" asChild>
          <Link to="." hash="home">
            Back to top <ArrowUp size={17} />
          </Link>
        </Button>
      </div>
    </footer>
  );
}
