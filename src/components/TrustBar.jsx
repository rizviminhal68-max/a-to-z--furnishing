import DynamicIcon from "./DynamicIcon";
import { trustItems } from "../lib/site";

export default function TrustBar() {
  return (
    <section className="border-b border-navy/10 bg-white" aria-label="Our service strengths">
      <div className="container-x grid grid-cols-2 gap-y-5 py-6 sm:py-7 lg:grid-cols-4 lg:gap-0">
        {trustItems.map((item, index) => (
          <div
            key={item.title}
            className={`flex items-center gap-3 lg:px-6 ${
              index > 0 ? "lg:border-l lg:border-navy/10" : ""
            }`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
              <DynamicIcon name={item.icon} className="h-5 w-5" />
            </span>
            <h3 className="text-xs font-bold leading-snug text-navy sm:text-sm">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
