
function HeroButtons() {
  return (
    <div className="flex w-full flex-col gap-3 min-[480px]:w-auto min-[480px]:flex-row">

      <a
        href="#get-started"
        className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 min-[480px]:w-auto sm:text-base"
      >
        Get Started →
      </a>

      <a
        href="#features"
        className="inline-flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 min-[480px]:w-auto sm:text-base"
      >
        Explore Features
      </a>

    </div>
  );
}

export default HeroButtons;
