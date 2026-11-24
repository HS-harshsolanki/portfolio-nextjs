import LandingNav from "./LandingNav";
import ScrollBackdrop from "./ScrollBackdrop";
import HeroScene from "./HeroScene";
import IntroBand from "./IntroBand";
import SkillsTrain from "./SkillsTrain";
import ThingsIDo from "./ThingsIDo";
import HowILeadScene from "./HowILeadScene";
import ProofRows from "./ProofRows";
import WorkWall from "./WorkWall";
import Closing from "./Closing";

export default function Landing() {
  return (
    <div className="landing relative">
      <ScrollBackdrop />
      <LandingNav />
      <main id="main-content" className="relative">
        <HeroScene />
        <IntroBand />
        <SkillsTrain />
        <ThingsIDo />
        <HowILeadScene />
        <ProofRows />
        <WorkWall />
        <Closing />
      </main>
    </div>
  );
}
