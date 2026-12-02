import { createClub } from "@/app/_lib/repositories/clubs";
import { CreateClubFormSchema } from "@/app/schema";
import { auth } from "@/app/_lib/auth";

export async function POST(request: Request) {
  const data = await request.json();
  const res = CreateClubFormSchema.safeParse(data);

  const session = await auth();

  if (!session?.user?.profileId) {
    return Response.json({ error: "Niste autorizovani." }, { status: 401 });
  }

  if (!res.success) {
    return Response.json({ error: res.error.issues }, { status: 400 });
  }

  const { club, error: errorClubs } = await createClub({
    ...res.data,
    managerId: session.user.profileId,
  });

  if (errorClubs) {
    if (errorClubs.code === "23505") {
      return Response.json(
        { error: "Ovaj email je već registrovan." },
        { status: 409 },
      );
    }

    console.error("Club insert error:", errorClubs);

    return Response.json(
      { error: "Greška prilikom kreiranja kluba." },
      { status: 500 },
    );
  }

  return Response.json(
    { success: "Klub je uspješno kreiran.", club },
    { status: 201 },
  );
}
