import { Photo } from "@/components/team/member-blocks";
import {
  TEAM_HEADING,
  TEAM_MEMBERS,
  TOPIC_CIRCLES,
  type TeamMember,
} from "@/config/team";

const Person = ({ member }: { member: TeamMember }) => (
  <li className="flex items-center gap-4">
    <Photo member={member} size="80px" />
    <div className="min-w-0">
      <p className="font-bold text-[#1B2870]">{member.name}</p>
      {member.role && <p className="text-sm text-[#4A5670]">{member.role}</p>}
      {member.logo && (
        <img
          src={member.logo.src}
          alt={member.logo.alt}
          loading="lazy"
          className="mt-2 h-9 w-auto"
        />
      )}
    </div>
  </li>
);

// Small-screen version of TeamCircle: the same content as stacked cards.
export const TeamList = () => {
  const groups = [
    {
      id: "orchestration",
      title: TEAM_HEADING.join(" "),
      members: TEAM_MEMBERS.filter((m) => !m.topic),
    },
    ...TOPIC_CIRCLES.map(({ id, label }) => ({
      id,
      title: `${id} · ${label}`,
      members: TEAM_MEMBERS.filter((m) => m.topic === id),
    })),
  ];

  return (
    <div
      className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      {groups.map((group) => (
        <section
          key={group.id}
          className={`rounded-3xl p-5 ${
            group.id === "orchestration"
              ? "bg-[#B5BAD4] sm:col-span-2"
              : "bg-[#DCE0EC]"
          }`}
        >
          <h3 className="mb-4 font-bold text-[#1B2870]">{group.title}</h3>
          <ul className="space-y-4">
            {group.members.map((member) => (
              <Person key={member.id} member={member} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
};
