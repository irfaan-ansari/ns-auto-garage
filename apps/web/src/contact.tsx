import { CalendarDays, PhoneCall } from "lucide-react";
import { Button } from "@workspace/ui/components/button";

import { phoneLink } from "./book";

export { phoneLink };
export function ContactActions({ onConsult }: { onConsult: () => void }) {
  const style =
    "h-12 gap-2 px-4 font-condensed text-base font-bold uppercase tracking-wide shadow-none";
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={onConsult}
        className={style + " bg-foreground text-white hover:bg-neutral-800"}
      >
        <CalendarDays />
        Book consultation
      </Button>
      <Button
        asChild
        variant="outline"
        className={style + " border-black/40 bg-transparent hover:bg-white"}
      >
        <a href={phoneLink}>
          <PhoneCall />
          Call us
        </a>
      </Button>
    </div>
  );
}
