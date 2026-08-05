import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import LogoCloud from "@/components/logoCloud";
// import Features from "@/components/features"
import CustomAgentShowcase from "@/components/customAgentShowcase";
import { createShowcaseItem } from "../helper/showcase-item";

import Footer from "@/components/footer";

const customAgentItems = [
  createShowcaseItem({
    label: "Q&A agents",
    subLabel: "Answers questions instantly using knowledge you already have.",
    icon: "💬",
    bg: "bg-[rgb(254,130,59)]",
    videoSrc:
      "https://videos.ctfassets.net/spoqsaf9291f/NbFul3fpx8iFqd92FdjZb/2a0b3f2e96fdcd6623bf0f97064bfc1c/web-qa-agent-4x3_final.mp4",
  }),
  createShowcaseItem({
    label: "Task routing agents",
    icon: "☑️",
    bg: "bg-purple-400",
    videoSrc:
      "https://videos.ctfassets.net/spoqsaf9291f/2BBKdrJqpdkidHvMHvgIk0/0d499deb99b740aec9317472171d72e5/web-task-router-1488x1116-coloredBG_final.mp4",
  }),
  createShowcaseItem({
    label: "Reporting agents",
    icon: "🗓️",
    bg: "bg-teal-500",
    videoSrc:
      "https://videos.ctfassets.net/spoqsaf9291f/3xpS1KlpBGIYvPV48fJVM9/484648af81f65176c36fd932dbbf3d88/web-status-reporter-4x3_final.mp4",
  }),
  createShowcaseItem({
    label: "Create your own",
    icon: "📝",
    bg: "bg-pink-400",
    videoSrc:
      "https://videos.ctfassets.net/spoqsaf9291f/1OLb7tmvBV87BCaVvTUhsO/bf8b7aa035add8cb4482c840342aa2f6/web-create-your-own-4x3_final.mp4",
  }),
];

const feature2Items = [
  createShowcaseItem({
    label: "Q&A agents",
    subLabel: "Answers questions instantly using knowledge you already have.",
    icon: "💬",
    bg: "bg-[rgb(254,130,59)]",
    videoSrc:
      "https://videos.ctfassets.net/spoqsaf9291f/NbFul3fpx8iFqd92FdjZb/2a0b3f2e96fdcd6623bf0f97064bfc1c/web-qa-agent-4x3_final.mp4",
  }),
];

export default function Home() {
  return (
    <>
      <Navbar />
      <div id="dark-hero" className="bg-[rgb(11,30,50)]">
        <Hero />
        <LogoCloud />
      </div>
      {/* <Features /> */}
      <div className="bg-[rgb(245,243,242)]">
        <CustomAgentShowcase className="mt-14 mb-14" items={customAgentItems} />
        <CustomAgentShowcase
          className="mt-14 mb-14"
          items={feature2Items}
          eyebrow="Notion Agent"
          title="You assign the tasks. Notion Agent does the work"
        />
      </div>
      <Footer />
    </>
  );
}
