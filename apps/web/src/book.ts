const garageNumber = "918108768996";
export const phoneLink = "tel:+" + garageNumber;

export function bookingUrl(request: {
  name: string;
  phone: string;
  kind: "Service booking" | "Consultation" | "Package quote";
  service?: string;
  make?: string;
  plan?: string;
  question?: string;
}) {
  const message = [
    "Hello NS Auto Garage,",
    request.kind + " request",
    "",
    "Name: " + request.name.trim(),
    "Phone: " + request.phone.trim(),
    request.service && "Service: " + request.service,
    request.make && "Make: " + request.make,
    request.plan && "Package: " + request.plan,
    request.question && "Question: " + request.question,
  ]
    .filter((line) => line !== undefined)
    .join("\n");
  return (
    "https://wa.me/" + garageNumber + "?text=" + encodeURIComponent(message)
  );
}
