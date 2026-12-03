import { createEditClub } from "@/app/_lib/repositories/clubs";
import { CreateClubFormSchema } from "@/app/schema";
import { auth } from "@/app/_lib/auth";

// Creating Club
export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.profileId) {
      return Response.json({ error: "Niste autorizovani." }, { status: 401 });
    }

    let data;

    try {
      data = await request.json();
    } catch (err) {
      return Response.json(
        { error: "Neispravan JSON format." },
        { status: 400 },
      );
    }
    const res = CreateClubFormSchema.safeParse(data);
    if (!res.success) {
      return Response.json({ error: res.error.issues }, { status: 400 });
    }

    const { club, error: errorClubs } = await createEditClub({
      ...res.data,
      managerId: session.user.profileId,
    });
    console.error("Unique constraint error:", errorClubs);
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
  } catch (err) {
    console.error(err);
    return Response.json(
      { error: "Greška prilikom kreiranja kluba." },
      { status: 500 },
    );
  }
}

// Editing
export async function PATCH(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.profileId) {
      return Response.json({ error: "Niste autorizovani." }, { status: 401 });
    }

    let data;
    try {
      data = await request.json();
    } catch (err) {
      return Response.json(
        { error: "Neispravan JSON format." },
        { status: 400 },
      );
    }

    const { id, ...clubData } = data;
    const res = CreateClubFormSchema.safeParse(clubData);

    if (!res.success) {
      return Response.json({ error: res.error.issues }, { status: 400 });
    }

    if (!Number.isInteger(id) || id <= 0) {
      return Response.json({ error: "Neispravan ID kluba." }, { status: 400 });
    }

    const { club, error: errorClubs } = await createEditClub(
      {
        ...res.data,
        managerId: session.user.profileId,
      },
      id,
    );

    if (errorClubs) {
      if (errorClubs.code === "23505") {
        return Response.json(
          { error: "Ovaj email je već registrovan." },
          { status: 409 },
        );
      }

      if (errorClubs.code === "PGRST116") {
        return Response.json({ error: "Klub nije pronađen." }, { status: 404 });
      }

      console.error("Club update error:", errorClubs);

      return Response.json(
        { error: "Greška prilikom uređivanja kluba." },
        { status: 500 },
      );
    }

    return Response.json(
      { success: "Klub je uspješno uređen.", club },
      { status: 200 },
    );
  } catch (err) {
    console.error(err);
    return Response.json(
      { error: "Greška prilikom uređivanja kluba." },
      { status: 500 },
    );
  }
}
