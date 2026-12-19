
function Logo() {
  return (
    <a
      href="/"
      className="flex shrink-0 items-center gap-2"
    >
      <img
        src="https://media.licdn.com/dms/image/v2/D560BAQEmQGXQnuf-Lg/company-logo_200_200/B56ZXVBgqfGoAI-/0/1743035698896/trylity_logo?e=2147483647&v=beta&t=5ZXm1STdwekyjwqTqnRnlKOWZ1XXhlG4cWYHkpwbHeY"
        alt="TryLity Logo"
        className="h-9 w-9 rounded-lg object-contain sm:h-10 sm:w-10"
      />

      <span className="text-lg font-bold tracking-tight text-gray-900 sm:text-xl">
        TryLity
      </span>
    </a>
  );
}

export default Logo;
