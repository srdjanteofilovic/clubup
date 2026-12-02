import { CreateFormSchema } from "@/app/schema";
import { createProfile } from "@/app/_lib/repositories/profiles";
import { createClub } from "@/app/_lib/repositories/clubs";

export async function POST(request: Request) {
  const data = await request.json();
  const res = CreateFormSchema.safeParse(data);

  if (!res.success) {
    return Response.json({ error: res.error.issues }, { status: 400 });
  }

  const { profile, errorProfiles } = await createProfile(res.data);

  if (errorProfiles) {
    if (errorProfiles.code === "23505") {
      return Response.json(
        { error: "Ovaj email je već registrovan." },
        { status: 409 },
      );
    }

    console.error("Profile insert error:", errorProfiles.message);

    return Response.json(
      { error: "Greška prilikom kreiranja profila." },
      { status: 500 },
    );
  }

  if (!profile) {
    return Response.json({ error: "Profil nije kreiran." }, { status: 500 });
  }

  const { club, error: errorClubs } = await createClub({
    clubName: res.data.clubName,
    city: res.data.city,
    address: res.data.address,
    clubEmail: res.data.clubEmail,
    managerId: profile.id,
  });

  if (errorClubs) {
    console.error("Club insert error:", errorClubs.message);

    return Response.json(
      { error: "Greška prilikom kreiranja kluba." },
      { status: 500 },
    );
  }

  return Response.json({
    success: "Registracija je uspješna.",
    profileId: profile.id,
    clubId: club.id,
  });
}
