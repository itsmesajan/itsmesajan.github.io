import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact and hire",
  description: "Hire Sajan Maharjan for a website, web app, UI/UX or graphic design project. Send a message or an email. Based in Lalitpur, Nepal.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return <Contact heading="h1" />;
}
