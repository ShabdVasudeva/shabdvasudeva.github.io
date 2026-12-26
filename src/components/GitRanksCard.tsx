import { DATA } from "@/data/portfolio";
import { GitRanksBadge } from "./GitRanksBadge";

const PROFILE = `https://gitranks.com/profile/${DATA.github}`;
const USER = `user/${DATA.github}`;

export function GitRanksCard() {
  return (
    <div className="corner reveal min-w-0 border-b border-r border-outline-variant/30 p-8 md:p-10 lg:col-span-5">
      <h3 className="mb-2 font-serif text-2xl">GitRanks</h3>
      <p className="mb-6 text-sm text-on-surface-variant">Live badges, served directly by GitRanks.</p>
      <div className="flex flex-col gap-4">
        <GitRanksBadge path={`${USER}/profile-card.svg`} href={PROFILE} label="GitRanks profile" />
        <GitRanksBadge path={`${USER}/month.svg`} href={PROFILE} label="GitRanks this month" />
        <div className="flex flex-wrap gap-4">
          <GitRanksBadge path={`${USER}/rank.svg`} href={PROFILE} label="GitRanks world rank" />
          <GitRanksBadge
            path={`${USER}/rank.svg`}
            query="scope=country"
            href={`${PROFILE}/country`}
            label="GitRanks India rank"
          />
        </div>
      </div>
    </div>
  );
}
