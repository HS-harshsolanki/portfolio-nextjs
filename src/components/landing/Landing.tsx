import fs from "node:fs";
import path from "node:path";
import LandingNav from "./LandingNav";
import ScrollBackdrop from "./ScrollBackdrop";
import HeroScene from "./HeroScene";
import IntroBand from "./IntroBand";
import SkillsTrain from "./SkillsTrain";
import ThingsIDo from "./ThingsIDo";
import HowILeadScene from "./HowILeadScene";
import ProofRows from "./ProofRows";
import WorkWall from "./WorkWall";
import AboutRoute from "./AboutRoute";
import Closing from "./Closing";

// Logos are used only when the file exists in /public/logos (bp and NICE are
// not freely distributable: drop the official SVGs in as bp.svg / nice.svg).
const LOGO_KEYS = ["bp", "nice", "fis", "infosys", "cognizant"] as const;

export default function Landing() {
  const logos: Record<string, string> = {};
  for (const k of LOGO_KEYS) {
    if (fs.existsSync(path.join(process.cwd(), "public", "logos", `${k}.svg`))) {
      logos[k] = `/logos/${k}.svg`;
    }
  }
  return (
    <div className="landing relative">
      <ScrollBackdrop />
      <LandingNav />
      <main id="main-content" className="relative">
        <HeroScene />
        <IntroBand logos={logos} />
        <SkillsTrain />
        <ThingsIDo />
        <HowILeadScene />
        <ProofRows />
        <WorkWall />
        <AboutRoute />
        <Closing />
      </main>
    </div>
  );
}
