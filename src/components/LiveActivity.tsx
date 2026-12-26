import { GitHubCard } from "./GitHubCard";
import { GitRanksCard } from "./GitRanksCard";
import { GutterArt } from "./GutterArt";
import { Section, SectionHeading } from "./Section";

export function LiveActivity() {
  return (
    <Section id="activity" art={<GutterArt variant="dots" side="right" position="top-40" />}>
      <SectionHeading title="Live Activity" note="Pulled from GitHub & GitRanks" />
      <div className="grid grid-cols-1 border-l border-t border-outline-variant/30 lg:grid-cols-12">
        <GitHubCard />
        <GitRanksCard />
      </div>
    </Section>
  );
}
