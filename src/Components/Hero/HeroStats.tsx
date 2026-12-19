
import {
  Users,MessageSquare,Workflow, Activity,
  Zap,MessageCircle,BarChart3,ShieldCheck,} from "lucide-react";

import { Fragment } from "react";

const cards = [
  // Statistics Cards
  {
    type: "stat",
    icon: Users,
    value: "10K+",
    label: "Customers",
  },
  {
    type: "stat",
    icon: MessageSquare,
    value: "2M+",
    label: "Messages",
  },
  {
    type: "stat",
    icon: Workflow,
    value: "500+",
    label: "Automation",
  },
  {
    type: "stat",
    icon: Activity,
    value: "99.9%",
    label: "Uptime",
  },

  // Feature Cards
  {
    type: "feature",
    icon: Zap,
    title: "Smart Automation",
    description: "Automate repetitive tasks and save valuable time.",
  },
  {
    type: "feature",
    icon: MessageCircle,
    title: "WhatsApp Integration",
    description: "Seamless WhatsApp Business API integration.",
  },
  {
    type: "feature",
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Track performance and improve with real-time insights.",
  },
  {
    type: "feature",
    icon: ShieldCheck,
    title: "Secure & Reliable",
    description: "Enterprise-grade security and 99.9% uptime guarantee.",
  },
];

function HeroStats() {
  return (
    <section className="w-full py-10">

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">

        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <Fragment key={index}>

              {/* Feature Section Heading */}
              {index === 4 && (
                <div className="col-span-full mb-3 text-center">
                  <p className="text-xs font-bold tracking-widest text-purple-500">
                    WHY CHOOSE TRYLITY
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                    Everything You Need to Succeed
                  </h2>
                </div>
              )}

              {/* Card Container */}
              <div className="flex min-w-0 items-center rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">

                {card.type === "stat" ? (

                  /* Statistics Card */
                  <div className="px-5 flex w-full items-center gap-19">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-blue-200 bg-blue-50">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-xl font-bold text-blue-600 sm:text-2xl md:text-3xl">
                        {card.value}
                      </h3>

                      <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                        {card.label}
                      </p>
                    </div>

                  </div>

                ) : (

                  /* Feature Card */
                  <div className="flex w-full items-center gap-3">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-purple-200 bg-purple-50">
                      <Icon className="h-6 w-6 text-purple-600" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-gray-800">
                        {card.title}
                      </h3>

                      <p className="mt-1 text-xs leading-relaxed text-gray-500">
                        {card.description}
                      </p>
                    </div>

                  </div>

                )}

              </div>

            </Fragment>
          );
        })}

      </div>

    </section>
  );
}

export default HeroStats;
