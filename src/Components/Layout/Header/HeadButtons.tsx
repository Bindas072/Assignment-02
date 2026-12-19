
function HeaderButtons() {
  return (
    <div className="hidden items-center gap-4 md:flex">
      <button className="text-sm font-medium text-gray-700 transition hover:text-blue-600">
        Login
      </button>

      <button className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
        Get Started
      </button>
    </div>
  );
}

export default HeaderButtons;
