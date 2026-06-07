import Image, { StaticImageData } from "next/image";
import clsx from "clsx";

type ColorStops = Record<string, readonly [string, string, string]>;

export const colorStops: ColorStops = {
  gray: ["#6b7280", "#4b5563", "#374151"],
  red: ["#ef4444", "#dc2626", "#b91c1c"],

  primary: ["#3b82f6", "#2563eb", "#1d4ed8"],
  secondary: ["#a855f7", "#9333ea", "#7e22ce"],

  blue: ["#60a5fa", "#3b82f6", "#1d4ed8"],
  green: ["#4ade80", "#22c55e", "#15803d"],
  yellow: ["#facc15", "#eab308", "#a16207"],
  orange: ["#fb923c", "#f97316", "#c2410c"],
  pink: ["#f472b6", "#ec4899", "#be185d"],
  indigo: ["#818cf8", "#6366f1", "#4338ca"],
  teal: ["#2dd4bf", "#14b8a6", "#0f766e"],
} as const;

interface GradientLayoutProps {
  color: string;
  children: React.ReactNode;
  image: string | StaticImageData;
  subtitle: string;
  title: string;
  description: string;
  roundImage: boolean;
}

export const GradientLayout = ({
  color,
  children,
  image,
  subtitle,
  title,
  description,
  roundImage = false,
}: GradientLayoutProps) => {
  const buildGradient = (stops: readonly string[]) =>
    `linear-gradient(
    to bottom,
    ${stops[0]} 0%,
    ${stops[1]} 15%,
    ${stops[2]} 40%,
    rgba(0,0,0,0.95) 75%
  )`;

  const gradients = Object.fromEntries(
    Object.entries(colorStops).map(([key, value]) => [
      key,
      buildGradient(value),
    ]),
  ) as Record<keyof typeof colorStops, string>;

  return (
    <div
      className={clsx("h-full overflow-y-auto")}
      style={{ background: gradients[color] }}
    >
      <div className={clsx("flex items-end p-10 ")}>
        <div className="p-5">
          <Image
            src={image}
            alt={title}
            width={318}
            height={400}
            className={`shadow size-40 border ${roundImage ? "rounded-full" : "rounded-sm"}`}
          />
        </div>
        <div className="p-5 text-white">
          <p className="text-xs font-bold uppercase">{subtitle}</p>
          <p className="text-4xl">{title}</p>
          <p className="text-xs">{description}</p>
        </div>
      </div>
      <div className="p-12.5">{children}</div>
    </div>
  );
};
