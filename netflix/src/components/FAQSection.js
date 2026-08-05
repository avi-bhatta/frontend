"use client";

import { useState } from "react";
import EmailForm from "./EmailForm";

const faqs = [
  {
    question: "What is Netflix?",
    answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want — all for one low monthly price.",
  },
  {
    question: "How much does Netflix cost?",
    answer: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from USD 2.99 to USD 22.99 a month. No extra costs, no contracts.",
  },
  {
    question: "Where can I watch?",
    answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app.",
  },
  {
    question: "How do I cancel?",
    answer: "Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees — start or stop your account anytime.",
  },
  {
    question: "What can I watch on Netflix?",
    answer: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
  },
  {
    question: "Is Netflix good for kids?",
    answer: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space. Kids profiles come with PIN-protected parental controls.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-12 px-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>

      {faqs.map((faq, i) => (
        <div key={i} className="mb-[2px]">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full bg-[#2d2d2d] hover:bg-[#3d3d3d] px-7 py-5 text-left text-lg font-medium flex items-center justify-between"
          >
            {faq.question}
            <span className={`text-2xl transition-transform ${openIndex === i ? "rotate-45" : ""}`}>
              +
            </span>
          </button>
          {openIndex === i && (
            <div className="bg-[#2d2d2d] px-7 py-5 text-gray-300 border-t border-black">
              {faq.answer}
            </div>
          )}
        </div>
      ))}

      <EmailForm />
    </section>
  );
}
