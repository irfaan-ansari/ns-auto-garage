import { ContactActions, phoneLink } from "./contact";
import { ServiceIcon } from "./service-icon";
import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  MapPin,
  PhoneCall,
  CalendarDays,
  Check,
  CarFront,
  Gauge,
  Cog,
  ClipboardCheck,
  FileText,
  Wrench,
  ShieldCheck,
  Clock3,
} from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { Badge } from "@workspace/ui/components/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@workspace/ui/components/card";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@workspace/ui/components/sheet";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@workspace/ui/components/navigation-menu";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@workspace/ui/components/carousel";
import { Separator } from "@workspace/ui/components/separator";
import { GarageFooter } from "./footer";
import { Booking } from "./booking";
import { plans, services } from "./services";
const listing = "https://share.google/VM9jyz1SBWRpNmlvD";
const links = [
  ["Home", "/"],
  ["About us", "/about"],
  ["Services", "/services"],
  ["Brands", "/brands"],
  ["Packages", "/packages"],
  ["Contact", ".", "contact"],
] as const;
const brand = (
  <Link
    to="/"
    aria-label="NS Auto Garage home"
    className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2"
  >
    <img
      src="/ns-mark.svg"
      width="91"
      height="48"
      alt=""
      className="w-14 min-[370px]:w-16 sm:w-[84px]"
    />
    <span className="grid -skew-x-12 gap-[.1em] font-display text-[13px] uppercase leading-none tracking-[.045em] min-[370px]:text-[15px] sm:text-[19px]">
      <span className="flex items-center gap-[.18em]">
        Auto
        <span
          aria-hidden="true"
          className="h-[.75em] grow bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_23%,transparent_23%_36%)]"
        />
      </span>
      Garage
    </span>
  </Link>
);
const cta =
  "h-13 rounded-sm px-4 sm:px-6 has-[>svg]:px-4 sm:has-[>svg]:px-6 font-condensed font-bold text-[17px] tracking-wide uppercase shadow-none";
const heading = "font-display text-4xl uppercase md:text-[4vw]";
const section = "grid gap-8 pt-12 lg:pt-[4.4vw] px-[4vw] lg:px-[5.6vw]";
const splitSection =
  "grid items-center gap-8 px-[4vw] py-10 md:grid-cols-2 lg:gap-[5vw] lg:px-[5.6vw] lg:py-16";
const intro =
  "flex flex-col items-start justify-center gap-6 px-[4vw] lg:px-[5.6vw] py-12 lg:pt-[6vw] lg:pb-[4.2vw] lg:pr-[3vw]";
type Service = (typeof services)[number];
export function Garage({
  detail,
  page,
}: {
  detail?: Service;
  page?: keyof typeof banners;
}) {
  const [booking, open] = useState<"service" | "consultation" | null>(null);
  const [choice, choose] = useState<string>();
  const book = () => open("service");
  const consult = () => open("consultation");
  const topic =
    detail?.title ?? (page === "packages" ? "Service packages" : undefined);
  const active = detail ? "/services" : page ? "/" + page : "/";
  return (
    <div id="home">
      <header className="flex items-center justify-between h-[70px] lg:h-[86px] gap-1 border-b px-[4vw] lg:px-[5.6vw] py-4">
        {brand}
        <NavigationMenu className="hidden xl:flex">
          <NavigationMenuList>
            {links.map(([name, url, hash]) => (
              <NavigationMenuItem key={url}>
                <NavigationMenuLink
                  active={url === active}
                  className="relative rounded-none px-[0.8vw] font-condensed text-[17px] font-bold uppercase tracking-wide data-[active=true]:bg-transparent data-active:bg-transparent data-active:after:absolute data-active:after:inset-x-2 data-active:after:-bottom-5 data-active:after:h-[3px] data-active:after:bg-primary"
                  asChild
                >
                  <Link to={url} hash={hash}>
                    {name}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex items-center gap-1">
          <Button
            onClick={book}
            className="h-10 px-3 sm:px-6 lg:h-13 rounded-sm font-condensed text-base sm:text-[17px] font-bold tracking-wide uppercase shadow-none"
          >
            <CalendarDays className="hidden sm:block" />
            Book service
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="xl:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined}>
              <SheetHeader>
                <SheetTitle>{brand}</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-2 px-4">
                {links.map(([name, url, hash]) => (
                  <SheetClose asChild key={url}>
                    <Button variant="ghost" className="justify-start" asChild>
                      <Link to={url} hash={hash}>
                        {name}
                      </Link>
                    </Button>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <main>
        {page && <PageBanner page={page} />}
        {detail ? (
          <>
            <PageBanner detail={detail} book={book} />
            <section id="coverage" className={section + " pb-14"}>
              <div className="grid gap-4">
                <h2 className={heading}>What we cover</h2>
                <p className="max-w-2xl leading-7 text-muted-foreground">
                  These are the services available for your car. Your estimate
                  lists the work and parts included in your booking.
                </p>
              </div>
              <ul className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
                {detail.jobs.map(({ title, description, items }) => (
                  <li key={title} className="border-t py-6">
                    <h3 className="flex items-start gap-3 font-condensed text-2xl font-bold leading-tight uppercase">
                      <Check
                        aria-hidden="true"
                        className="mt-1 size-5 shrink-0 text-primary"
                      />
                      {title}
                    </h3>
                    <p className="mt-2 pl-8 text-sm leading-6 text-muted-foreground">
                      {description}
                    </p>
                    {items && (
                      <ul className="mt-3 grid list-disc gap-2 pl-12 text-sm leading-6 marker:text-primary">
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-4 bg-accent p-5">
                <h3 className="font-condensed text-2xl font-bold uppercase">
                  Questions about this service?
                </h3>
                <ContactActions onConsult={consult} />
              </div>
            </section>
            <section className={section + " bg-[#faf9f6] pb-14"}>
              <h2 className={heading}>Explore other services</h2>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {services
                  .filter(({ slug }) => slug !== detail.slug)
                  .map(({ slug, title }) => (
                    <li key={slug}>
                      <Link
                        to="/services/$slug"
                        params={{ slug }}
                        className="group/card flex h-full items-center gap-4 border bg-white p-4 font-condensed text-xl font-bold uppercase leading-tight transition-colors hover:border-primary hover:bg-accent focus-visible:outline-primary [&>svg:first-child]:size-10 [&>svg]:shrink-0"
                      >
                        <ServiceIcon slug={slug} />
                        {title}
                        <ArrowUpRight className="ml-auto size-5 text-primary" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          </>
        ) : page === "services" ? (
          <ServiceGrid all />
        ) : page === "about" ? (
          <About />
        ) : page ? (
          <Options
            packages={page === "packages"}
            onSelect={(value) => {
              choose(value);
              book();
            }}
          />
        ) : (
          <Home />
        )}
      </main>
      <GarageFooter
        brand={brand}
        listing={listing}
        onConsult={consult}
        onBook={book}
      />
      {booking && (
        <Booking
          consultation={booking === "consultation"}
          topic={topic}
          choice={choice}
          initial={
            page === "packages"
              ? "service-contracts"
              : (detail?.slug ?? services[0].slug)
          }
          close={() => {
            open(null);
            choose(undefined);
          }}
        />
      )}
    </div>
  );
}
const photos = [
  ["engine", "Mechanic working under the bonnet"],
  ["brakes", "Mechanic servicing the front brake of a white hatchback"],
  ["polish", "Technician polishing a red car bonnet"],
] as const;
function Workshop() {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setIndex(api.selectedScrollSnap());
    update();
    api.on("select", update).on("reInit", update);
    return () => {
      api.off("select", update).off("reInit", update);
    };
  }, [api]);
  return (
    <div className="relative min-h-[68vw] overflow-hidden md:min-h-80">
      <Carousel
        opts={{ loop: true }}
        setApi={setApi}
        aria-label="Workshop photos"
        className="absolute inset-0 [&>[data-slot=carousel-content]]:h-full"
      >
        <CarouselContent className="ml-0 h-full">
          {photos.map(([id, alt]) => (
            <CarouselItem key={id} className="pl-0">
              <img
                className="size-full object-cover brightness-90 contrast-110"
                src={"/workshop/" + id + ".jpg"}
                alt={alt}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/80 to-transparent"
        />
        <CarouselPrevious className="top-auto bottom-[6%] left-[6%] size-11 rounded-sm border-white/60 bg-black/40 text-white translate-y-0" />
        <CarouselNext className="top-auto right-auto bottom-[6%] left-[calc(6%+52px)] size-11 rounded-sm border-white/60 bg-black/40 text-white translate-y-0" />
        <div
          className="pointer-events-none absolute bottom-[6%] left-[calc(6%+116px)] flex h-11 items-center gap-3 font-condensed text-lg text-white drop-shadow-md"
          aria-live="polite"
        >
          <strong className="text-2xl">0{index + 1}</strong>
          <Separator className="data-[orientation=horizontal]:w-14 bg-white" />
          {String(photos.length).padStart(2, "0")}
        </div>
      </Carousel>
    </div>
  );
}
function Kicker({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 font-condensed text-[15px] font-bold uppercase tracking-[.17em] text-primary in-[.text-white]:text-highlight">
      {children}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="grid bg-[#191919] text-white md:grid-cols-2">
        <div
          className={
            intro +
            " relative isolate overflow-hidden before:absolute before:inset-y-0 before:right-[3%] before:-z-10 before:w-[21%] before:-skew-x-[18deg] before:bg-[repeating-linear-gradient(90deg,#ffffff06_0_18%,transparent_18%_26%)]"
          }
        >
          <Kicker>NS Auto Garage</Kicker>
          <h1 className="font-display text-[14vw] leading-[1.08] tracking-[-.02em] uppercase md:text-[6.4vw]">
            Expert car
            <br />
            <span className="text-highlight">repair &amp; care</span>
          </h1>
          <p className="max-w-[29em] font-medium leading-7 text-neutral-300 lg:text-lg">
            Due for a service or hearing a new noise? Talk to our team. We’ll
            explain what needs fixing and what it costs before work begins.
          </p>
          <div className="flex w-full flex-col gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap">
            <Button
              className={
                cta + " h-15 text-primary-foreground hover:bg-primary/90"
              }
              size="lg"
              asChild
            >
              <a href={phoneLink}>
                <PhoneCall className="mr-1 size-5" />
                <span className="grid text-left leading-none">
                  <span className="text-xs tracking-[.16em]">Call us</span>
                  <span className="text-xl">081087 68996</span>
                </span>
              </a>
            </Button>
            <Button
              className={
                cta +
                " h-15 border-white/40 bg-transparent text-white hover:bg-white hover:text-foreground"
              }
              size="lg"
              variant="outline"
              asChild
            >
              <Link to="/services">
                Our Services
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <Separator className="mt-2 max-w-[36rem] bg-white/20" />
          <div className="flex w-full max-w-[36rem] justify-between gap-1 font-condensed text-[13px] font-bold uppercase sm:text-base">
            {[Wrench, ShieldCheck, Clock3].map((Icon, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 sm:gap-3 leading-tight not-first:border-l not-first:pl-[2vw]"
              >
                <Icon className="size-5 sm:size-7 shrink-0 text-highlight" />
                <span className="w-min">
                  {
                    ["Skilled mechanics", "Quality parts", "Quick turnaround"][
                      i
                    ]
                  }
                </span>
              </div>
            ))}
          </div>
        </div>
        <Workshop />
      </section>
      <ServiceGrid />
      <section
        id="about"
        className={
          splitSection +
          " relative isolate overflow-hidden bg-[#191919] text-[#faf9f6] before:absolute before:inset-y-0 before:right-0 before:-z-10 before:w-[24%] before:-skew-x-[24deg] before:bg-[repeating-linear-gradient(90deg,#ffffff08_0_18%,transparent_18%_26%)]"
        }
      >
        <img
          loading="lazy"
          src="/workshop/garage.jpg"
          className="aspect-[4/3] w-full max-w-2xl justify-self-center object-cover"
          alt="Mechanics servicing a red SUV and a silver hatchback in an open workshop"
        />
        <div className="flex max-w-xl flex-col items-start gap-6">
          <Kicker>About us</Kicker>
          <h2 className={heading}>N.S. Auto Garage</h2>
          <p className="leading-7 text-neutral-300">
            Tell us what’s changed in the way your car drives. We’ll inspect it,
            explain what needs attention and walk you through the repair options
            before work begins.
          </p>
          <Button className={cta} asChild>
            <Link to="/about">
              More about us <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <Founder />
      <Process />
      <SymptomFinder />
    </>
  );
}

const symptoms = [
  [
    "A warning light came on",
    "car-diagnostics-electrical-services",
    "Tell us which symbol appeared and whether it stays on or flashes. A dashboard photo can help us identify the warning.",
  ],
  [
    "The AC blows warm air",
    "car-air-conditioning-ac-services",
    "Does the air start cold and warm up later? Tell us whether the airflow changes when you adjust the fan speed.",
  ],
  [
    "I hear a squeal when braking",
    "brake-system-services",
    "Let us know when the sound first appeared and whether you noticed any change in how the pedal feels.",
  ],
  [
    "The car rattles over bumps",
    "suspension-steering-services",
    "Tell us where the noise seems to come from and whether it happens on turns as well as uneven roads.",
  ],
  [
    "Gear changes feel rough",
    "transmission-gearbox-services",
    "Tell us whether the car is manual or automatic and which gear changes feel different.",
  ],
];

function SymptomFinder() {
  const [selected, select] = useState(0);
  const [, slug, prompt] = symptoms[selected];
  const service = services.find((item) => item.slug === slug)!;
  return (
    <section
      aria-labelledby="symptom-heading"
      className={
        section +
        " mt-12 bg-[#faf9f6] pb-12 lg:my-0 lg:mt-[4.4vw] lg:pb-[4.4vw]"
      }
    >
      <div className="grid justify-items-center gap-4 text-center">
        <Kicker>Find a service</Kicker>
        <h2 id="symptom-heading" className={heading}>
          What’s your car doing?
        </h2>
      </div>
      <div className="grid gap-3">
        <div className="grid gap-2 md:grid-cols-5 lg:gap-3">
          {symptoms.map(([label, key], i) => (
            <button
              key={key}
              type="button"
              aria-pressed={selected === i}
              aria-controls="service-suggestion"
              onClick={() => select(i)}
              className="group/card relative flex cursor-pointer items-center gap-3 border bg-white p-3 text-left font-condensed text-lg font-bold leading-tight transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:shadow-[inset_0_-3px_var(--color-primary)] md:flex-col md:gap-4 md:py-6 md:text-center lg:text-xl [&>svg]:size-9 [&>svg]:shrink-0 md:[&>svg]:size-14"
            >
              <ServiceIcon slug={key} />
              <span className="text-balance">{label}</span>
              {selected === i && (
                <span className="ml-auto grid size-5 shrink-0 place-items-center bg-primary text-primary-foreground md:absolute md:top-2 md:right-2">
                  <Check aria-hidden="true" className="size-4" />
                </span>
              )}
            </button>
          ))}
        </div>
        <div
          id="service-suggestion"
          aria-live="polite"
          aria-atomic="true"
          className="grid items-center gap-5 border bg-white p-5 sm:p-7 lg:grid-cols-[1fr_1.5fr_auto] lg:gap-8"
        >
          <div className="grid gap-2">
            <Kicker>Suggested service</Kicker>
            <h3 className="font-condensed text-3xl font-bold uppercase">
              {service.title}
            </h3>
          </div>
          <p className="leading-7 text-muted-foreground">{prompt}</p>
          <Button
            asChild
            className={cta + " justify-self-start text-primary-foreground"}
          >
            <Link to="/services/$slug" params={{ slug }}>
              View service <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className={section}>
      <div className="grid gap-4">
        <Kicker>How it works</Kicker>
        <h2 className={heading}>Our Process</h2>
      </div>
      <div className="grid gap-px bg-border border sm:grid-cols-2 lg:grid-cols-4">
        {["Inspect", "Quote", "Repair", "Handover"].map((title, i) => (
          <Card key={title} className="rounded-none border-0 py-10 shadow-none">
            <CardHeader className="gap-3">
              <span className="font-condensed text-lg font-medium text-primary">
                0{i + 1}
              </span>
              <CardTitle className="font-condensed text-[29px] uppercase">
                {title}
              </CardTitle>
              <CardDescription>
                {
                  [
                    "We check your car and identify the problem.",
                    "Review the work and approve the estimate.",
                    "Our mechanics complete the agreed repairs.",
                    "We check the work and explain what was done.",
                  ][i]
                }
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
function ServiceGrid({ all = false }: { all?: boolean }) {
  const cards = services.map(({ slug, title, desc }, i) => {
    return (
      <Link
        className="group/card block h-full"
        key={slug}
        to="/services/$slug"
        params={{ slug }}
      >
        <Card className="h-full justify-between rounded-none border-0 shadow-none transition-colors hover:bg-accent lg:py-10">
          <CardHeader className="gap-4">
            <div className="flex items-center justify-between">
              <ServiceIcon slug={slug} />
              <span className="font-display text-5xl text-neutral-200">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <CardTitle className="min-h-[2.3em] font-condensed text-[29px] leading-tight uppercase">
              {title}
            </CardTitle>
            <CardDescription className="leading-6">{desc}</CardDescription>
          </CardHeader>
          <CardFooter className="gap-2 font-condensed text-[17px] uppercase [&>svg]:text-primary">
            View details
            <ArrowUpRight className="size-4" />
          </CardFooter>
        </Card>
      </Link>
    );
  });
  const control =
    "static size-11 translate-y-0 rounded-sm shadow-none hover:bg-primary hover:text-primary-foreground";
  return (
    <section id="services" className={section + " min-w-0 pb-12"}>
      {!all && (
        <div className="grid gap-4">
          <Kicker>What we fix</Kicker>
          <h2 className={heading}>Our Services</h2>
        </div>
      )}
      {all ? (
        <div className="grid gap-px bg-border border sm:grid-cols-2 lg:grid-cols-4">
          {cards}
        </div>
      ) : (
        <Carousel
          aria-label="Garage services"
          opts={{ align: "start", loop: true }}
          className="min-w-0 [&>[data-slot=carousel-content]]:border-l"
        >
          <CarouselContent className="ml-0">
            {cards.map((card) => (
              <CarouselItem
                key={card.key}
                className="border-y border-r pl-0 sm:basis-1/2 lg:basis-1/4"
              >
                {card}
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Button
              asChild
              variant="ghost"
              className="rounded-none border-b-2 border-primary font-condensed text-base uppercase"
            >
              <Link to="/services">
                View all services <ArrowRight />
              </Link>
            </Button>
            <div className="flex gap-2">
              <CarouselPrevious
                className={control}
                aria-label="Previous service"
              />
              <CarouselNext className={control} aria-label="Next service" />
            </div>
          </div>
        </Carousel>
      )}
    </section>
  );
}
const makes = [
  "Audi",
  "BMW",
  "Chevrolet",
  "Ford",
  "Honda",
  "Hyundai",
  "Kia",
  "Lexus",
  "Mazda",
  "Mercedes-Benz",
  "Mitsubishi",
  "Nissan",
  "Suzuki",
  "Toyota",
  "Volkswagen",
  "Other make",
];
function Options({
  packages,
  onSelect,
}: {
  packages: boolean;
  onSelect: (value: string) => void;
}) {
  return (
    <section id={packages ? "plans" : "makes"} className={section + " pb-16"}>
      <div
        className={
          "grid gap-px border bg-border " +
          (packages
            ? "sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-2 md:grid-cols-4")
        }
      >
        {!packages &&
          makes.map((make) => (
            <button
              key={make}
              type="button"
              onClick={() => onSelect(make)}
              className="group relative isolate flex aspect-square w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-background transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 300 300"
                className="absolute inset-0 -z-10 size-full text-primary"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  transform="rotate(135 150 135)"
                >
                  <circle
                    cx="150"
                    cy="135"
                    r="108"
                    pathLength="100"
                    strokeDasharray="75 25"
                    opacity=".16"
                  />
                  <circle
                    cx="150"
                    cy="135"
                    r="99"
                    pathLength="100"
                    strokeDasharray=".22 1.78"
                    strokeWidth="9"
                    opacity=".28"
                  />
                  <circle
                    cx="150"
                    cy="135"
                    r="108"
                    pathLength="100"
                    strokeDasharray="11 89"
                    strokeDashoffset="-64"
                    strokeWidth="3"
                  />
                </g>
                <path
                  fill="currentColor"
                  opacity=".75"
                  d="M0 278h12L2 300H0z M18 278h9l-10 22H8z M33 278h9l-10 22h-9z"
                />
              </svg>
              <ArrowUpRight className="absolute right-[6%] top-[6%] size-4 text-muted-foreground group-hover:text-primary lg:size-5" />
              <span className="absolute top-[27%] grid h-[36%] w-[52%] place-items-center motion-safe:transition-transform motion-safe:group-hover:scale-105">
                {make === "Other make" ? (
                  <CarFront className="size-2/3 text-primary" />
                ) : (
                  <img
                    src={`/brands/${make.toLowerCase()}.png`}
                    alt=""
                    className="size-full min-h-0 object-contain"
                  />
                )}
              </span>
              <span className="absolute bottom-[10%] font-condensed text-base font-bold uppercase tracking-wide lg:text-2xl">
                {make}
              </span>
            </button>
          ))}
        {packages &&
          plans.map(({ title, description, items, featured }) => (
            <article
              key={title}
              data-featured={featured}
              className="flex flex-col gap-5 bg-background p-6 data-[featured=true]:bg-accent data-[featured=true]:ring-2 data-[featured=true]:ring-primary data-[featured=true]:ring-inset xl:p-8"
            >
              <div className="flex items-center justify-between">
                <CarFront className="size-8 text-primary" />
                {featured && (
                  <Badge className="-skew-x-6 rounded-none px-3 py-1 font-condensed text-sm font-bold uppercase tracking-widest">
                    Featured
                  </Badge>
                )}
              </div>
              <h2 className="font-condensed text-3xl font-bold uppercase">
                {title}
              </h2>
              <p className="text-muted-foreground leading-6">{description}</p>
              <h3 className="border-t pt-5 font-condensed text-xl font-bold uppercase">
                What's included
              </h3>
              <ul className="mb-3 grid gap-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6">
                    <Check
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-primary"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                type="button"
                className={cta + " mt-auto"}
                onClick={() => onSelect(title)}
                aria-label={"Request a quote for the " + title}
              >
                Request a quote <ArrowRight />
              </Button>
            </article>
          ))}
      </div>
      {packages && (
        <div
          id="plan-details"
          className="grid gap-3 border-l-4 border-primary bg-[#faf9f6] p-6"
        >
          <h2 className="font-condensed text-2xl font-bold uppercase">
            Before you book
          </h2>
          <p className="max-w-3xl leading-7">
            Your quote confirms the number of visits, oil specification and
            included work. After each visit, you'll receive a checklist showing
            what needs attention now and what can wait. We'll quote separately
            for any repairs, extra fluids or parts outside your plan and ask for
            approval before starting.
          </p>
          <Link
            className="font-bold underline underline-offset-4"
            to="/services/$slug"
            params={{ slug: "service-contracts" }}
          >
            View service contract details
          </Link>
        </div>
      )}
      {packages ? <PackageGuide /> : <BrandGuide />}
    </section>
  );
}

function PackageGuide() {
  return (
    <>
      <section className="grid items-center gap-8 py-6 md:grid-cols-2 lg:gap-16">
        <div className="grid gap-5">
          <Kicker>After your visit</Kicker>
          <h2 className={heading}>Your service report</h2>
          <p className="max-w-lg leading-7 text-muted-foreground">
            Take a look at a sample checklist. It separates work already done
            from items to monitor and repairs that need your approval.
          </p>
        </div>
        <div className="border border-t-4 border-t-primary px-6 py-3">
          <h3 className="flex items-center gap-3 py-4 font-condensed text-xl font-bold uppercase">
            <ClipboardCheck className="text-primary" /> Sample checklist
          </h3>
          <dl>
            {[
              [
                "Completed",
                "Changed the engine oil and fitted a new oil filter.",
              ],
              [
                "Monitor",
                "Front tyres show uneven wear. Recheck the tread at the next visit.",
              ],
              [
                "Awaiting approval",
                "Cabin filter is clogged. Replacement quoted separately.",
              ],
            ].map(([status, note]) => (
              <div key={status} className="grid gap-1 border-t py-4">
                <dt className="font-bold">{status}</dt>
                <dd className="text-sm leading-6 text-muted-foreground">
                  {note}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Reviews />
      <Faq
        label="Plan details"
        title="Package FAQs"
        items={[
          [
            "Does an inspection include replacement parts?",
            "Only replacements listed in your quote are included. For example, the brake check covers measuring pad wear. If the pads need replacing, we’ll give you a separate estimate for parts and labour.",
          ],
          [
            "How many visits does the annual price cover?",
            "The number depends on your vehicle’s service schedule and how far you drive. Share your current mileage and typical yearly distance so we can include the visit count in your quote.",
          ],
          [
            "What if I don’t know my engine size?",
            "Send the garage your make, model, year and engine variant through the contact options on Google. We can help identify the right package before you request a quote.",
          ],
          [
            "Does requesting a quote confirm an appointment?",
            "Your request is pending until the garage confirms a time with you. You can review the price and included work before approving the service.",
          ],
        ]}
      />
    </>
  );
}
function Reviews() {
  return (
    <section className="grid overflow-hidden bg-neutral-950 text-white md:grid-cols-2">
      <img
        src="/workshop/inspection.jpg"
        loading="lazy"
        alt="Technician reviewing inspection results with a driver"
        className="h-52 w-full object-cover md:h-full md:max-h-96"
      />
      <div className="grid content-center justify-items-start gap-5 p-7 lg:p-12">
        <Kicker>Customer reviews</Kicker>
        <h2 className="font-display text-3xl uppercase lg:text-5xl">
          Hear from other drivers
        </h2>
        <p className="max-w-lg leading-7 text-neutral-300">
          Read recent reviews on Google to see what drivers say about estimates,
          communication and the work on their cars.
        </p>
        <Button asChild className={cta}>
          <a href={listing}>
            View garage on Google <ArrowUpRight />
          </a>
        </Button>
      </div>
    </section>
  );
}
function Faq({
  label,
  title,
  items,
}: {
  label: string;
  title: string;
  items: string[][];
}) {
  return (
    <section className="grid gap-6 pt-6 md:grid-cols-[2fr_3fr]">
      <div className="grid content-start gap-4">
        <Kicker>{label}</Kicker>
        <h2 className={heading}>{title}</h2>
      </div>
      <div className="border-t">
        {items.map(([question, answer]) => (
          <details key={question} className="group border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold">
              {question}
              <span
                aria-hidden="true"
                className="text-2xl text-primary group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-5 leading-7 text-muted-foreground">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
function BrandGuide() {
  return (
    <>
      <section
        id="visit"
        className={
          splitSection +
          " -mx-[4vw] my-4 bg-[#faf9f6] lg:-mx-[5.6vw] lg:my-[calc(4.4vw-2rem)]"
        }
      >
        <div className="grid justify-items-start gap-6">
          <h2 className="font-display text-3xl uppercase sm:text-4xl lg:text-[3vw]">
            Before your visit
          </h2>
          <p className="max-w-sm leading-7 text-muted-foreground">
            Call us to check availability for your model and arrange a time.
          </p>
          <Button asChild className={cta}>
            <a href={phoneLink}>
              <PhoneCall />
              081087 68996
            </a>
          </Button>
        </div>
        <ol className="divide-y divide-black/10">
          {[
            [
              "Share your car details",
              "Have the make, model, year and engine size handy.",
            ],
            [
              "Describe the job",
              "Tell us which service you need or what you have noticed.",
            ],
            [
              "Confirm your visit",
              "Check parts availability, the estimate and your appointment time.",
            ],
          ].map(([title, copy], i) => (
            <li key={title} className="flex gap-5 py-5 first:pt-0 last:pb-0">
              <span
                aria-hidden="true"
                className="font-display text-2xl text-primary"
              >
                0{i + 1}
              </span>
              <div>
                <h3 className="font-condensed text-xl font-bold uppercase">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {copy}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <Reviews />
      <Faq
        label="Vehicle enquiries"
        title="Brand FAQs"
        items={[
          [
            "Is every model of a listed brand covered?",
            "The logos help you select a make for your enquiry. Availability depends on the model, year and type of work. Confirm those details with the garage before your visit.",
          ],
          [
            "What if my make is missing?",
            "Select Other make and choose the service you need. When you contact us to arrange a time, tell us the make and model so we can check availability.",
          ],
          [
            "Can I ask for a specific brand of parts?",
            "Yes. Tell us your preference when discussing the estimate. Ask us to confirm the part number, price and lead time before you approve the work.",
          ],
          [
            "What should I bring to my first visit?",
            "Bring your service records if you have them. A recent invoice helps us see which filters, fluids or parts have already been changed.",
          ],
        ]}
      />
    </>
  );
}
function Founder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-title"
      className={splitSection + " bg-[#faf9f6]"}
    >
      <div className="flex max-w-xl flex-col items-start gap-6">
        <Kicker>Meet the founder</Kicker>
        <div className="grid gap-2">
          <h2 id="founder-title" className={heading}>
            Naim
          </h2>
          <p className="font-condensed text-xl font-bold uppercase tracking-wide">
            Founder <span className="mx-1 text-primary">/</span> NS Auto Garage
          </p>
        </div>
        <p className="leading-7 text-muted-foreground">
          Naim still works under the bonnet at the garage he founded. His
          approach starts with listening to the driver. When did the rattle
          start? Does it happen on a cold morning or only when you turn?
        </p>
        <p className="leading-7 text-muted-foreground">
          Those details guide the inspection. Before repairs begin, the team
          walks you through the findings, the options and the cost.
        </p>
        <Button asChild className={cta}>
          <Link to="." hash="process">
            How we work <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="relative w-full max-w-2xl justify-self-center overflow-hidden">
        <img
          src="/workshop/naim-workshop.jpg"
          alt="AI-generated portrait of Naim, founder of NS Auto Garage"
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-px -left-3 h-[13%] w-[22%] -skew-x-[24deg] bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_18%,transparent_18%_26%)]"
        />
      </div>
    </section>
  );
}
const banners = {
  about: {
    label: "About us / Vashi, Navi Mumbai",
    title: "NS Auto",
    highlight: "Garage",
    photo: "garage",
    description:
      "At our Vashi workshop, we look after cars across a range of makes. From an oil change to a gearbox repair, we explain what your car needs and agree on the cost with you first.",
    action: "Explore services",
    link: { to: "/services" },
    secondary: "Meet the founder",
    anchor: "founder",
  },
  services: {
    label: "What we fix",
    title: "Our",
    highlight: "Services",
    photo: "engine",
    description:
      "From routine servicing to brake repairs and engine diagnostics, see what each job covers and book the work your car needs.",
    action: "Browse services",
    link: { to: ".", hash: "services" },
    secondary: "Find the garage",
    anchor: "contact",
  },
  brands: {
    label: "Service enquiries",
    title: "Car",
    highlight: "Brands",
    photo: "brands",
    description:
      "Choose your car make to start a service request. Our team will confirm availability for your model, year and engine.",
    action: "Choose your make",
    link: { to: ".", hash: "makes" },
    secondary: "Before your visit",
    anchor: "visit",
  },
  packages: {
    label: "Annual maintenance",
    title: "Service",
    highlight: "Packages",
    photo: "inspection",
    description:
      "Compare maintenance plans by engine size. We use your model, mileage and service history to quote a fixed price for the year.",
    action: "Compare plans",
    link: { to: ".", hash: "plans" },
    secondary: "Before you book",
    anchor: "plan-details",
  },
} as const;

function PageBanner(
  props: { detail: Service; book: () => void } | { page: keyof typeof banners },
) {
  const detail = "detail" in props ? props.detail : undefined;
  const banner = "page" in props ? banners[props.page] : undefined;
  const photo = !detail
    ? banner?.photo
    : /brake|suspension/.test(detail.slug)
      ? "brakes"
      : /inspection|contracts|electrical/.test(detail.slug)
        ? "inspection"
        : /body-shop|paint/.test(detail.slug)
          ? "polish"
          : "engine";
  return (
    <section className="relative isolate overflow-hidden bg-[#131416] text-white">
      <img
        alt=""
        src={`/workshop/${photo}.jpg`}
        fetchPriority="high"
        className="absolute right-0 bottom-0 -z-20 h-64 w-full object-cover md:h-full md:w-[68%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,transparent_0%,#131416_15rem)] md:bg-[linear-gradient(90deg,#131416_32%,rgba(19,20,22,0.94)_42%,rgba(19,20,22,0.60)_57%,transparent_82%)]"
      />
      <div className="flex min-h-[39rem] flex-col items-start justify-center gap-4 px-[4vw] pt-6 pb-44 sm:min-h-[36rem] md:min-h-[28rem] md:w-[60%] md:py-8 md:pr-0 lg:min-h-[clamp(30rem,36vw,35rem)] lg:gap-5 lg:pl-[5.6vw]">
        {detail ? (
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-condensed text-base font-bold uppercase tracking-widest text-highlight hover:text-white"
          >
            <ArrowLeft className="size-4" />
            All services
          </Link>
        ) : (
          <Kicker>{banner!.label}</Kicker>
        )}
        <h1 className="text-balance font-display text-[clamp(2.25rem,9vw,4rem)] leading-[1.1] uppercase md:text-[clamp(2.5rem,5vw,5.5rem)]">
          {detail ? (
            detail.title
          ) : (
            <>
              {banner!.title}{" "}
              <span className="text-highlight">{banner!.highlight}</span>
            </>
          )}
        </h1>
        <p className="max-w-[45ch] leading-7 text-zinc-200 lg:text-lg lg:leading-8">
          {detail?.desc ?? banner?.description}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">
          {"book" in props ? (
            <Button
              className={cta + " text-primary-foreground hover:bg-primary/90"}
              onClick={props.book}
            >
              <CalendarDays />
              Book this service
            </Button>
          ) : (
            <Button
              className={cta + " text-primary-foreground hover:bg-primary/90"}
              asChild
            >
              <Link {...banners[props.page].link}>
                {banners[props.page].action} <ArrowRight />
              </Link>
            </Button>
          )}
          <Link
            className="inline-flex items-center gap-2 font-condensed text-lg font-bold uppercase hover:text-highlight"
            to="."
            hash={detail ? "coverage" : banner?.anchor}
          >
            {detail ? "What we cover" : banner?.secondary}{" "}
            <ArrowRight className="size-4 rotate-90 text-highlight" />
          </Link>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute right-[4vw] bottom-0 flex items-end gap-1 lg:right-[5.6vw]"
      >
        <span className="mr-2 h-8 w-20 -skew-x-[22deg] bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_18%,transparent_18%_26%)]" />
        {detail && (
          <div className="border-b-4 border-primary bg-[#faf9f6] p-3 md:p-5">
            <ServiceIcon slug={detail.slug} />
          </div>
        )}
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <section className={section}>
        <Kicker>Our approach</Kicker>
        <h2 className={heading}>Why choose us</h2>
        <div className="grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              Icon: Gauge,
              title: "Checks guided by symptoms",
              copy: "Tell us when a noise starts or whether a fault comes and goes. Those details help us decide what to test first.",
            },
            {
              Icon: ClipboardCheck,
              title: "Clear priorities",
              copy: "We explain which findings need attention now and what you can plan for a later visit, so you can budget for the work.",
            },
            {
              Icon: FileText,
              title: "Costs you can review",
              copy: "We walk you through the estimate before repairs begin. If the inspection reveals additional work, we ask for approval first.",
            },
            {
              Icon: Cog,
              title: "Parts matched to your car",
              copy: "The same model can use different components across production years. We check your vehicle details when discussing parts and repair options.",
            },
            {
              Icon: CalendarDays,
              title: "Maintenance that fits",
              copy: "We use mileage, past work and the manufacturer’s service schedule to plan the next visit. Bring your last invoice to help us avoid repeating work.",
            },
            {
              Icon: Wrench,
              title: "A clear handover",
              copy: "When you collect your car, we explain what we did, what we checked afterwards and what to watch for before the next service.",
            },
          ].map(({ Icon, title, copy }) => (
            <article
              key={title}
              className="grid content-start gap-4 bg-background p-7"
            >
              <Icon className="size-9 text-primary" />
              <h3 className="font-condensed text-2xl font-bold uppercase">
                {title}
              </h3>
              <p className="leading-7 text-muted-foreground">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="pt-12 lg:pt-[4.4vw]">
        <Founder />
      </div>
      <Process />
      <div className={section + " pb-16"}>
        <Reviews />
        <section className="grid gap-6 py-5 md:grid-cols-2">
          <div className="grid content-start gap-4">
            <Kicker>Visit the garage</Kicker>
            <h2 className={heading}>Your first visit</h2>
          </div>
          <div className="grid justify-items-start gap-5">
            <p className="leading-7">
              Choose your make and request a service. Then contact the garage to
              confirm a time and check directions. Have your model year, mileage
              and any recent service records handy.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className={cta}>
                <Link to="/brands">
                  Select your make <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className={cta}>
                <a href={listing}>
                  <MapPin />
                  Get directions
                </a>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
