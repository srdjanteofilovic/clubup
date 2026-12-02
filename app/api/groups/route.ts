import { createGroup } from "@/app/_lib/repositories/groups";
import { GroupSchema } from "@/app/schema";

export async function POST(request: Request) {
  const data = await request.json();
  const res = GroupSchema.safeParse(data);

  if (!res.success) {
    return Response.json({ error: res.error.issues }, { status: 400 });
  }

  const { group, error: errorGroups } = await createGroup(res.data);

  if (errorGroups) {
    console.error("Group insert error:", errorGroups.message);

    return Response.json(
      { error: "Greška prilikom kreiranja grupe." },
      { status: 500 },
    );
  }

  return Response.json(
    {
      success: "Grupa je uspješno kreirana.",
      group,
    },
    { status: 201 },
  );
}
