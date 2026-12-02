import Image from "next/image";

type AvatarStackProps = {
  members: {
    id: string;
    name: string;
    image?: string | null;
  }[];
  max?: number;
};

function AvatarStack({ members, max = 4 }: AvatarStackProps) {
  const visibleMembers = members.slice(0, max);
  const remaining = members.length - max;

  return (
    <div className="flex items-center">
      {visibleMembers.map((member, index) => (
        <div
          key={member.id}
          title={member.name}
          className={`relative h-9 w-9 overflow-hidden rounded-full border-2 border-white bg-primary-100 ${
            index !== 0 ? "-ml-3" : ""
          }`}
        >
          {member.image ? (
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="36px"
              className="object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-xs font-semibold text-primary-700">
              {member.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </span>
          )}
        </div>
      ))}

      {remaining > 0 && (
        <div className="-ml-3 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-primary-600 text-xs font-semibold text-white">
          +{remaining}
        </div>
      )}
    </div>
  );
}

export default AvatarStack;
