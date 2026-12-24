import { ArrowUpRight, Phone, UserRound, Wrench } from "lucide-react";
import { useState } from "react";
import { Button } from "@workspace/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@workspace/ui/components/dialog";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@workspace/ui/components/select";
import { services } from "./services";
import { bookingUrl } from "./book";

const field =
  "h-12 rounded-none border-white/20 bg-black/30 pl-11 text-white placeholder:text-zinc-400 focus-visible:border-highlight focus-visible:ring-primary/20";
const action =
  "h-14 w-full bg-primary font-condensed text-lg font-bold uppercase tracking-wide text-primary-foreground hover:bg-primary/90";
const symbol =
  "pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-highlight";

function Dial() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 160"
      className="pointer-events-none absolute -right-4 -bottom-10 size-40 text-highlight opacity-20 sm:right-2 sm:size-48 sm:opacity-60"
    >
      <g fill="none" stroke="currentColor" transform="rotate(135 80 80)">
        <circle cx="80" cy="80" r="72" strokeOpacity=".4" />
        <circle
          cx="80"
          cy="80"
          r="61"
          pathLength="120"
          strokeWidth="10"
          strokeDasharray="0.6 1.4"
        />
        <circle
          cx="80"
          cy="80"
          r="50"
          pathLength="100"
          strokeDasharray="75 25"
          strokeWidth="2"
        />
        <circle
          cx="80"
          cy="80"
          r="50"
          pathLength="100"
          strokeDasharray="16 84"
          strokeDashoffset="-59"
          strokeWidth="6"
        />
      </g>
      <path fill="currentColor" d="M76 77L123 41 83 84Z" />
      <circle cx="80" cy="80" r="6" fill="currentColor" />
    </svg>
  );
}

export function ServiceSelect({
  value,
  onChange,
  id,
  booking = false,
}: {
  value: string;
  onChange: (slug: string) => void;
  id: string;
  booking?: boolean;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        className={
          booking
            ? field +
              " w-full min-w-0 data-[size=default]:h-12 [&>span]:truncate [&>span]:block [&>svg]:text-white"
            : "w-full"
        }
        id={id}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        position={booking ? "popper" : undefined}
        className={
          booking
            ? "w-(--radix-select-trigger-width) rounded-none border-white/20 bg-zinc-900 text-white [&_[role=option]]:rounded-none [&_[role=option]:focus]:bg-primary/15 [&_[role=option]:focus]:text-highlight-soft"
            : undefined
        }
      >
        {services.map((s) => (
          <SelectItem value={s.slug} key={s.slug}>
            {s.title}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function Booking({
  initial,
  consultation,
  topic,
  choice,
  close,
}: {
  initial: string;
  consultation: boolean;
  topic?: string;
  choice?: string;
  close: () => void;
}) {
  const [slug, select] = useState(initial);
  const context =
    slug === initial || initial !== "service-contracts" ? choice : undefined;
  const [question, setQuestion] = useState(topic ?? "");
  const plan = initial === "service-contracts" ? context : undefined;
  return (
    <Dialog
      defaultOpen
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent className="max-h-[92dvh] w-[calc(100%-2rem)] sm:max-w-2xl grid-cols-1 gap-0 overflow-y-auto rounded-none border-0 bg-[#151618] p-0 text-white shadow-2xl [&_[data-slot=dialog-close]]:grid [&_[data-slot=dialog-close]]:size-9 [&_[data-slot=dialog-close]]:place-items-center [&_[data-slot=dialog-close]]:border [&_[data-slot=dialog-close]]:border-white/30 [&_[data-slot=dialog-close]]:bg-black/60">
        <DialogHeader className="relative isolate overflow-hidden border-b border-white/10 bg-[linear-gradient(110deg,#1b1c20_35%,#471c25)] p-5 text-left sm:p-8">
          <Dial />
          <div className="relative flex items-center gap-3 font-condensed text-sm font-bold uppercase tracking-[.18em] text-highlight">
            <span
              aria-hidden="true"
              className="h-3 w-7 -skew-x-[22deg] bg-[repeating-linear-gradient(90deg,currentColor_0_5px,transparent_5px_9px)]"
            />
            NS Auto Garage
          </div>
          <DialogTitle className="relative mt-2 font-display text-3xl font-normal uppercase tracking-normal sm:text-4xl">
            {consultation
              ? "Book consultation"
              : plan
                ? "Request a quote"
                : "Book service"}
          </DialogTitle>
          <DialogDescription className="relative max-w-64 leading-5 text-zinc-300">
            Review your details in WhatsApp and tap Send to submit your request.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid min-w-0 grid-cols-1 gap-5 p-5 sm:p-8 [&_label]:font-condensed [&_label]:text-base [&_label]:font-bold [&_label]:uppercase [&_label]:tracking-wider"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            window.location.assign(
              bookingUrl({
                name: String(data.get("name")),
                phone: String(data.get("phone")),
                kind: consultation
                  ? "Consultation"
                  : plan
                    ? "Package quote"
                    : "Service booking",
                service: consultation
                  ? topic
                  : services.find((s) => s.slug === slug)?.title,
                make: plan ? undefined : context,
                plan,
                question:
                  consultation && question.trim() !== topic
                    ? question.trim() || undefined
                    : undefined,
              }),
            );
          }}
        >
          <div className="grid grid-cols-1 gap-2">
            {consultation ? (
              <>
                <Label htmlFor="question">
                  What do you need help with? (optional)
                </Label>
                <div className="relative">
                  <Wrench className={symbol} />
                  <Input
                    className={field}
                    id="question"
                    placeholder="e.g. AC blowing warm air"
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    maxLength={65}
                  />
                </div>
              </>
            ) : (
              <>
                {context && (
                  <strong className="mb-1 border-l-2 border-primary bg-primary/10 px-3 py-2 text-sm text-highlight-soft">
                    {context}
                  </strong>
                )}
                <Label htmlFor="service">Service</Label>
                <div className="relative">
                  <ServiceSelect
                    booking
                    id="service"
                    value={slug}
                    onChange={select}
                  />
                  <Wrench className={symbol} />
                </div>
              </>
            )}
          </div>
          <div className="grid grid-cols-1 gap-2">
            <Label htmlFor="name">Your name</Label>
            <div className="relative">
              <UserRound className={symbol} />
              <Input
                className={field}
                placeholder="Full name"
                id="name"
                name="name"
                autoComplete="name"
                pattern=".*\S.*"
                title="Enter your name"
                required
                maxLength={80}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <Label htmlFor="phone">Phone number</Label>
            <div className="relative">
              <Phone className={symbol} />
              <Input
                className={field}
                placeholder="Mobile number"
                id="phone"
                name="phone"
                autoComplete="tel"
                type="tel"
                required
                pattern="[+]?(?: *[0-9]){7,20} *"
                title="Enter at least 7 digits"
                maxLength={20}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" className={action}>
              Continue to WhatsApp <ArrowUpRight className="size-5" />
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
