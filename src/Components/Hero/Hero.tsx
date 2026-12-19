import HeroBadge from "./HeroBadge.tsx";
import HeroTitle from "./HeroTitle.tsx";
import HeroDescription from "./HeroDescription.tsx";
import HeroButtons from "./HeroButtons.tsx";
import HeroImage from "./HeroImage.tsx";
import HeroStats from "./HeroStats.tsx";

function Hero() {
  return (
    <section className="w-full overflow-hidden bg-gradient-to-b from-[#faf9ff] to-white">

      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 ">

        {/* Hero Content + Dashboard */}
        <div className="grid grid-cols-1 items-center gap-1 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:gap-10 2xl:gap-14">

          {/* Left Side - Hero Content */}
          <div className="flex min-w-0 flex-col items-center gap-6 text-center xl:items-start xl:text-left">

            <HeroBadge />

            <HeroTitle />

            <HeroDescription />

            <HeroButtons />

          </div>

          {/* Right Side - Dashboard Preview */}
          <div className="w-full min-w-0 ">
            <HeroImage />
          </div>

        </div>

        {/* Bottom Statistics */}
        <div className=" mt-12 sm:mt-16 lg:mt-20">
          <HeroStats />
        </div>

      </div>
    </section>
  );
}

export default Hero;
