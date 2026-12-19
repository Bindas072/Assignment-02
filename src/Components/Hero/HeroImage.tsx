
const stats = [
  { label: "Total Messages", value: "12,540", growth: "12.5%" },
  { label: "Active Contacts", value: "1,250", growth: "8.2%" },
  { label: "Response Rate", value: "85.6%", growth: "15.3%" },
  { label: "Automation", value: "32", growth: "11.1%" },
];

const chats = [
  {
    name: "Rahul Sharma",
    message: "Hi, I need more information...",
    time: "10:30 AM",
    unread: "2",
    avatar: "RS",
    color: "bg-teal-100 text-teal-700",
  },
  {
    name: "Priya Patel",
    message: "Thanks! It was helpful.",
    time: "09:15 AM",
    avatar: "PP",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Amit Verma",
    message: "When will it be delivered?",
    time: "Yesterday",
    unread: "1",
    avatar: "AV",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Sneha Kapoor",
    message: "Great support!",
    time: "Yesterday",
    avatar: "SK",
    color: "bg-purple-100 text-purple-700",
  },
];

const days = [
  "May 20",
  "May 21",
  "May 22",
  "May 23",
  "May 24",
  "May 25",
  "May 26",
];

const chartPoints = [
  [0, 165],
  [100, 90],
  [200, 105],
  [300, 48],
  [400, 80],
  [500, 30],
  [600, 10],
];

function HeroImage() {
  return (
    <div className="@container w-full min-w-0">

      {/* Dashboard Main Card */}
      <div className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl shadow-indigo-100/50 sm:rounded-2xl">

        <div className="flex min-w-0">

          {/* Sidebar */}
          <aside className="hidden w-14 shrink-0 flex-col items-center gap-6 border-r border-gray-100 py-5 @lg:flex">

            {/* Logo */}
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
              T
            </div>

            {/* Sidebar Icons */}
            {[
              { icon: "⌂", active: true },
              { icon: "▤", active: false },
              { icon: "♙", active: false },
              { icon: "♧", active: false },
              { icon: "⚙", active: false },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-xl ${
                  item.active
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-gray-500"
                }`}
              >
                {item.icon}
              </div>
            ))}

          </aside>

          {/* Dashboard Content */}
          <div className="min-w-0 flex-1 p-3 sm:p-4 md:p-5 @2xl:p-6">

            {/* Header */}
            <div className="mb-5 flex min-w-0 items-center justify-between gap-2 sm:mb-6">

              <h2 className="text-base font-bold text-gray-900 sm:text-lg md:text-xl">
                Dashboard
              </h2>

              <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                <div className="hidden rounded-lg border border-gray-200 px-3 py-2 text-[10px] font-medium text-gray-700 sm:block md:text-xs">
                  May 20 – May 26
                  <span className="ml-2">⌄</span>
                </div>

                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm text-gray-600 sm:h-9 sm:w-9">
                  ♙
                </div>

              </div>
            </div>

            {/* Statistics Cards */}
            <div className="mb-4 grid grid-cols-2 gap-3 sm:mb-5 sm:gap-4 @xl:grid-cols-4">

              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="min-w-0 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-shadow hover:shadow-md @2xl:p-4"
                >

                  <p className="text-[10px] font-medium leading-relaxed text-gray-500 sm:text-xs">
                    {stat.label}
                  </p>

                  <h3 className="mt-2 whitespace-nowrap text-lg font-bold text-gray-900 sm:text-xl @2xl:text-2xl">
                    {stat.value}
                  </h3>

                  <p className="mt-1 text-[10px] font-semibold text-green-500 sm:text-xs">
                    ↑ {stat.growth}
                  </p>

                </div>
              ))}

            </div>

            {/* Chart + Recent Chats */}
            <div className="grid min-w-0 grid-cols-1 gap-4 @2xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">

              {/* Messages Overview */}
              <div className="min-w-0 overflow-hidden rounded-xl border border-gray-100 p-3 shadow-sm sm:p-4">

                {/* Chart Header */}
                <div className="mb-5 flex items-center justify-between gap-2">

                  <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                    Messages Overview
                  </h3>

                  <button
                    type="button"
                    className="shrink-0 rounded-lg border border-gray-200 px-2 py-1.5 text-[10px] font-medium text-gray-600 sm:px-3 sm:text-xs"
                  >
                    This Week ⌄
                  </button>

                </div>

                {/* Chart Area */}
                <div className="flex min-w-0">

                  {/* Y Axis */}
                  <div className="flex h-40 shrink-0 flex-col justify-between pb-5 pr-2 text-[9px] text-gray-500 sm:h-48 sm:pr-3 sm:text-xs">
                    <span>8K</span>
                    <span>6K</span>
                    <span>4K</span>
                    <span>2K</span>
                    <span>0</span>
                  </div>

                  {/* Graph */}
                  <div className="relative min-w-0 flex-1">

                    {/* Grid Lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pb-5">
                      {[1, 2, 3, 4, 5].map((item) => (
                        <div
                          key={item}
                          className="w-full border-t border-gray-100"
                        />
                      ))}
                    </div>

                    {/* SVG Chart */}
                    <svg
                      viewBox="0 0 600 210"
                      preserveAspectRatio="none"
                      className="relative h-40 w-full sm:h-48"
                      role="img"
                      aria-label="Weekly messages overview chart"
                    >

                      <defs>
                        <linearGradient
                          id="heroChartGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#635BEB"
                            stopOpacity="0.2"
                          />

                          <stop
                            offset="100%"
                            stopColor="#635BEB"
                            stopOpacity="0.01"
                          />
                        </linearGradient>
                      </defs>

                      {/* Graph Background */}
                      <path
                        d="
                          M 0 165
                          C 30 140, 65 85, 100 90
                          S 160 115, 200 105
                          S 260 40, 300 48
                          S 360 95, 400 80
                          S 465 15, 500 30
                          S 550 75, 600 10
                          L 600 195 L 0 195 Z
                        "
                        fill="url(#heroChartGradient)"
                      />

                      {/* Graph Line */}
                      <path
                        d="
                          M 0 165
                          C 30 140, 65 85, 100 90
                          S 160 115, 200 105
                          S 260 40, 300 48
                          S 360 95, 400 80
                          S 465 15, 500 30
                          S 550 75, 600 10
                        "
                        fill="none"
                        stroke="#635BEB"
                        strokeWidth="3"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />

                      {/* Graph Points */}
                      {chartPoints.map(([cx, cy], index) => (
                        <circle
                          key={index}
                          cx={cx}
                          cy={cy}
                          r="4"
                          fill="#635BEB"
                        />
                      ))}

                    </svg>

                    {/* X Axis */}
                    <div className="grid grid-cols-7 gap-0 text-center text-[7px] text-gray-500 sm:text-[9px] md:text-[10px]">
                      {days.map((day) => (
                        <span key={day} className="whitespace-nowrap">
                          {day}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </div>

              {/* Recent Chats */}
              <div className="min-w-0 rounded-xl border border-gray-100 p-3 shadow-sm sm:p-4">

                {/* Chats Header */}
                <div className="mb-5 flex items-center justify-between gap-2">

                  <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                    Recent Chats
                  </h3>

                  <button
                    type="button"
                    className="shrink-0 text-[10px] font-medium text-indigo-600 sm:text-xs"
                  >
                    View All
                  </button>

                </div>

                {/* Chat List */}
                <div className="flex flex-col gap-5">

                  {chats.map((chat) => (
                    <div
                      key={chat.name}
                      className="flex min-w-0 items-center gap-2 sm:gap-3"
                    >

                      {/* Avatar */}
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold sm:h-10 sm:w-10 ${chat.color}`}
                      >
                        {chat.avatar}
                      </div>

                      {/* Chat Information */}
                      <div className="min-w-0 flex-1">

                        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-1">

                          <h4 className="truncate text-[10px] font-semibold text-gray-900 sm:text-xs">
                            {chat.name}
                          </h4>

                          <span className="shrink-0 text-[8px] text-gray-400 sm:text-[10px]">
                            {chat.time}
                          </span>

                        </div>

                        <p className="mt-1 truncate text-[9px] text-gray-500 sm:text-[10px]">
                          {chat.message}
                        </p>

                      </div>

                      {/* Unread Messages */}
                      {chat.unread && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-[9px] font-semibold text-white">
                          {chat.unread}
                        </span>
                      )}

                    </div>
                  ))}

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroImage;
