import { useId } from "react";
import { getSubtitle, type TeamMember } from "@/config/team";

// Every size is a fraction of the big circle (1 unit = 1/1000 of its diameter),
// so the whole composition scales with its container.
export const unit = (n: number, ...scales: number[]) =>
  `${(n * scales.reduce((a, b) => a * b, 1)) / 10}cqw`;

export const Photo = ({
  member,
  size,
}: {
  member: TeamMember;
  size: string;
}) => {
  const initials = member.name
    .split(" ")
    .filter((_, i, all) => i === 0 || i === all.length - 1)
    .map((part) => part[0])
    .join("");

  return (
    <div
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#1B2870] font-bold text-white"
      style={{ width: size, height: size, fontSize: `calc(${size} * 0.34)` }}
    >
      {member.photo ? (
        // Slight zoom hides the white corners baked into the source photos.
        <img
          src={member.photo}
          alt={member.name}
          loading="lazy"
          className="h-full w-full scale-[1.03] object-cover"
        />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </div>
  );
};

const Logo = ({ member, height }: { member: TeamMember; height: string }) =>
  member.logo && (
    <img
      src={member.logo.src}
      alt={member.logo.alt}
      loading="lazy"
      className="w-auto max-w-none shrink-0"
      style={{ height }}
    />
  );

// Path for curved text, centred on the top (1) or bottom (-1) of a circle.
// Nearly a full circle, so long text at a large scale is never cut off.
export const arc = (r: number, direction: 1 | -1) => {
  // Rounded, because Node and browsers differ in the last digits of sin/cos,
  // which breaks hydration.
  const x = (r * Math.sin(0.1)).toFixed(3);
  const y = (r * Math.cos(0.1) * direction).toFixed(3);
  return `M -${x} ${y} A ${r} ${r} 0 1 ${direction === 1 ? 1 : 0} ${x} ${y}`;
};

/** Name curved over the photo, subject curved under it, logo centred below. */
export const RoundBlock = ({
  member,
  blockScale,
  textScale,
  logoScale,
}: {
  member: TeamMember;
  blockScale: number;
  textScale: number;
  logoScale: number;
}) => {
  const id = useId();
  const photo = 100;
  const gap = 6;
  const nameSize = 15 * textScale;
  const subtitleSize = 12 * textScale;
  // Text on the top arc grows outwards from its baseline; on the bottom arc it
  // grows inwards, so that baseline sits one letter height further out.
  const nameRadius = photo / 2 + gap;
  const subtitleRadius = photo / 2 + gap + subtitleSize * 0.75;
  const half = photo / 2 + gap + nameSize;

  return (
    <div
      className="flex flex-col items-center"
      style={{ gap: unit(4, blockScale) }}
    >
      <div
        className="relative flex items-center justify-center"
        style={{
          width: unit(half * 2, blockScale),
          height: unit(half * 2, blockScale),
        }}
      >
        <Photo member={member} size={unit(photo, blockScale)} />
        <svg
          viewBox={`${-half} ${-half} ${half * 2} ${half * 2}`}
          className="absolute inset-0 h-full w-full overflow-visible"
          textAnchor="middle"
        >
          <path id={`${id}-name`} d={arc(nameRadius, 1)} fill="none" />
          <path id={`${id}-subtitle`} d={arc(subtitleRadius, -1)} fill="none" />
          <text fill="#1B2870" fontWeight="bold" fontSize={nameSize}>
            <textPath href={`#${id}-name`} startOffset="50%">
              {member.name}
            </textPath>
          </text>
          <text fill="#6B7A90" fontSize={subtitleSize}>
            <textPath href={`#${id}-subtitle`} startOffset="50%">
              {getSubtitle(member)}
            </textPath>
          </text>
        </svg>
      </div>
      <Logo member={member} height={unit(34, blockScale, logoScale)} />
    </div>
  );
};
