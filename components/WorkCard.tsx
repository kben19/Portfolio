import Link from "next/link";
import { ArrowRight } from "lucide-react";

type WorkStat = {
    value: string;
    label: string;
};

type WorkCardProps = {
    href: string;
    title: string;          // employer name(s), read out with the link
    logo: React.ReactNode;
    period: string;         // e.g. "Now", "Before"
    summary: string;
    linkLabel: string;
    stats?: WorkStat[];
    featured?: boolean;     // dark panel with large copy — for the current employer
};

export default function WorkCard({
    href,
    title,
    logo,
    period,
    summary,
    linkLabel,
    stats = [],
    featured = false,
}: WorkCardProps) {
    return (
        <article
            className={[
                "group relative flex flex-col justify-between gap-12 px-6 pb-8 pt-10",
                featured
                    // Left padding lines the copy up with .container-max (see globals.css)
                    ? "min-h-[27.5rem] bg-slate-900 text-white lg:min-h-[35rem] lg:pl-[max(1.5rem,calc(50vw-clamp(36rem,43vw,55rem)+1.5rem))] lg:pr-16"
                    : "min-h-[25rem] bg-emerald-100 text-gray-900 lg:px-10",
            ].join(" ")}
        >
            {/* ===== LOGO + PERIOD ===== */}
            <div className="flex items-start justify-between gap-4">
                <div className="origin-top-left transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none">
                    {logo}
                </div>
                <p className={`font-semibold ${featured ? "text-slate-400" : "text-emerald-700"}`}>{period}</p>
            </div>

            <div className={`flex flex-col items-start gap-6 ${featured ? "flex-1" : ""}`}>
                <p
                    className={
                        featured
                            // my-auto centres the copy between the logo and the link
                            ? "my-auto max-w-[25em] text-[1.375rem] font-medium leading-[1.4] tracking-[-0.01em] lg:text-3xl lg:leading-[1.4]"
                            : "max-w-prose leading-relaxed text-gray-700"
                    }
                >
                    {summary}
                </p>

                {stats.length > 0 && (
                    <dl className="grid w-full grid-cols-2 gap-6">
                        {stats.map((s) => (
                            <div key={s.label} className="flex flex-col-reverse justify-end gap-1">
                                <dt className="text-sm text-gray-600">{s.label}</dt>
                                <dd className="text-4xl font-bold tracking-tight">{s.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                {/* The ::after covers the panel, so the whole card is clickable */}
                <Link
                    href={href}
                    aria-label={`${linkLabel}: ${title}`}
                    className={`inline-flex min-h-[44px] items-center gap-2.5 text-lg font-semibold after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-inset ${featured ? "focus-visible:after:ring-emerald-400" : "focus-visible:after:ring-emerald-700"}`}
                >
                    {linkLabel}
                    <ArrowRight
                        size={20}
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                </Link>
            </div>
        </article>
    );
}
