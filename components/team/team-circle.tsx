import { useId } from "react";
import { RoundBlock, arc, unit } from "@/components/team/member-blocks";
import {
  TEAM_HEADING,
  TEAM_HEADING_ID,
  TEAM_LAYOUT,
  TEAM_MEMBERS,
  TOPIC_CIRCLES,
} from "@/config/team";

// Topic name curved along the inside of a small circle, letter on its edge.
const CurvedTopic = ({
  letter,
  label,
  atBottom,
}: {
  letter: string;
  label: string;
  atBottom: boolean;
}) => {
  const id = useId();
  const badgeY = atBottom ? 152 : -152;
  return (
    <svg
      viewBox="-156 -156 312 312"
      className="absolute inset-0 h-full w-full overflow-visible"
      textAnchor="middle"
      fontWeight="bold"
    >
      <circle cy={badgeY} r={18} fill="#1B2870" />
      <text y={badgeY + 6} fill="white" fontSize={17}>
        {letter}
      </text>
      <path id={id} d={atBottom ? arc(128, -1) : arc(114, 1)} fill="none" />
      <text fill="#1B2870" fontSize={15}>
        <textPath href={`#${id}`} startOffset="50%">
          {label}
        </textPath>
      </text>
    </svg>
  );
};

const TOPIC_CLASS =
  "absolute aspect-square w-[31.2%] -translate-x-1/2 -translate-y-1/2";
const BLOCK_CLASS = "absolute w-max -translate-x-1/2 -translate-y-1/2";

const at = ({ x, y }: { x: number; y: number }) => ({
  left: `${x}%`,
  top: `${y}%`,
});

export const TeamCircle = () => {
  const { positions, ...scales } = TEAM_LAYOUT;

  return (
    <div
      className="relative aspect-square w-full"
      style={{
        containerType: "inline-size",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <div className="absolute inset-0 rounded-full bg-[#B5BAD4]" />
      {TOPIC_CIRCLES.map((circle) => (
        <div
          key={circle.id}
          className={`${TOPIC_CLASS} rounded-full bg-[#DCE0EC]`}
          style={at(circle)}
        />
      ))}
      {/* After all circles, so no circle covers a neighbour's badge. */}
      {TOPIC_CIRCLES.map((circle) => (
        <div key={circle.id} className={TOPIC_CLASS} style={at(circle)}>
          <CurvedTopic
            letter={circle.id}
            label={circle.label}
            atBottom={circle.labelAt === "bottom"}
          />
        </div>
      ))}

      <div className={BLOCK_CLASS} style={at(positions[TEAM_HEADING_ID])}>
        <h3
          className="whitespace-nowrap text-center font-bold text-[#1B2870]"
          style={{
            fontSize: unit(18, scales.blockScale, scales.textScale),
            lineHeight: 1.2,
          }}
        >
          {TEAM_HEADING[0]}
          <br />
          {TEAM_HEADING[1]}
        </h3>
      </div>

      {TEAM_MEMBERS.map((member) => (
        <div
          key={member.id}
          className={BLOCK_CLASS}
          style={at(positions[member.id])}
        >
          <RoundBlock member={member} {...scales} />
        </div>
      ))}
    </div>
  );
};
