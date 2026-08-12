import Clock from "@/components/Clock";
import ListenerCount from "@/components/ListenerCount";
import SocialLinks from "@/components/SocialLinks";
import Player from "@/components/Player";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center justify-between overflow-hidden">
      {/* 1. Fixed background, swaps image by orientation via CSS */}
      <div className="hero-bg -z-20" aria-hidden />

      {/* 2. Fixed grain overlay */}
      <div className="grain-overlay -z-10" aria-hidden />

      {/* 3. Top row: clock / listener count / social links */}
      <div className="safe-t safe-px fixed inset-x-0 top-0 z-10 flex items-center justify-between pt-4">
        <div className="safe-l">
          <Clock />
        </div>
        <ListenerCount />
        <div className="safe-r">
          <SocialLinks />
        </div>
      </div>

      {/* Page title, sits above the player, quiet and out of the way */}
      <div className="mt-24 flex flex-col items-center text-center sm:mt-28">
        <p className="text-[11px] uppercase tracking-[0.3em] text-dusk-50/60">
          Prayagraj, at dusk
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-dusk-50 drop-shadow-sm sm:text-5xl">
          Ghat Radio
        </h1>
      </div>

      {/* 4. The player, bottom-anchored */}
      <div className="safe-pb sticky bottom-0 z-10 flex w-full justify-center pb-6">
        <Player />
      </div>
    </main>
  );
}
