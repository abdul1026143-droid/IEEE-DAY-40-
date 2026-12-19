
import type { Metadata } from "next";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | NexaFlow Digital",
  description:
    "Get in touch with NexaFlow Digital for web development, design and digital solutions.",
};

export default function ContactPage() {
  return (
    <main className="bg-slate-950">

      <section className="px-6 py-16 text-center">

        <p className="font-semibold text-teal-400">
          GET IN TOUCH
        </p>

        <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
          Let's Work Together
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-slate-400">
          Have a project in mind? Contact our team
          and let's create something amazing together.
        </p>

      </section>

      <ContactForm />

    </main>
  );
}
