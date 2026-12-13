import { Hero } from "@/components/home/Hero";
import { AwardMarquee } from "@/components/home/AwardMarquee";
import { AnimalDay } from "@/components/home/AnimalDay";
import { NoisyDay } from "@/components/home/NoisyDay";
import { TrainDay } from "@/components/home/TrainDay";
import { EverydayMagic } from "@/components/home/EverydayMagic";
import { ShopPreview } from "@/components/home/ShopPreview";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { JournalPreview } from "@/components/home/JournalPreview";
import { FreebiesBand } from "@/components/home/Freebies";

export default function Home() {
  return (
    <>
      <Hero />
      <AwardMarquee />
      <AnimalDay />
      <NoisyDay />
      <TrainDay />
      <EverydayMagic />
      <ShopPreview />
      <AboutTeaser />
      <JournalPreview />
      <FreebiesBand />
    </>
  );
}
