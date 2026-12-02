import { auth } from "@/app/_lib/auth";
import { CreateMemberFormSchema } from "@/app/schema";

import { createMember } from "@/app/_lib/repositories/members";
import {
  uploadMemberPhoto,
  deleteMemberPhoto,
} from "@/app/_lib/repositories/membersStorage";

export async function POST(request: Request) {
  let uploadedPath: string | null = null;

  try {
    const session = await auth();

    if (!session?.user?.profileId) {
      return Response.json(
        { error: "Morate biti prijavljeni." },
        { status: 401 },
      );
    }

    const formData = await request.formData();

    const rawParents = formData.get("parents");

    let parents;

    try {
      parents = JSON.parse(typeof rawParents === "string" ? rawParents : "[]");
    } catch {
      return Response.json(
        { error: "Podaci o roditeljima nisu ispravni." },
        { status: 400 },
      );
    }

    const uploadedFile = formData.get("profilePicture");

    const input = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      dateOfBirth: formData.get("dateOfBirth"),
      phone: formData.get("phone"),
      profilePicture: uploadedFile instanceof File ? uploadedFile : undefined,
      groupId: formData.get("groupId"),
      beltRank: formData.get("beltRank"),
      height: formData.get("height"),
      weight: formData.get("weight"),
      parents,
    };

    const parsed = await CreateMemberFormSchema.safeParseAsync(input);

    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues }, { status: 400 });
    }

    const data = parsed.data;

    if (data.profilePicture) {
      const { path, error: uploadError } = await uploadMemberPhoto(
        data.profilePicture,
        data.groupId,
      );

      if (uploadError || !path) {
        console.error("MEMBER PHOTO UPLOAD ERROR:", uploadError);

        return Response.json(
          { error: "Fotografija člana nije uspješno uploadovana." },
          { status: 500 },
        );
      }

      uploadedPath = path;
    }

    const { member, error } = await createMember({
      firstName: data.firstName,
      lastName: data.lastName,
      dateOfBirth: data.dateOfBirth,
      phone: data.phone || undefined,
      profilePicture: uploadedPath,
      beltRank: data.beltRank,
      height: data.height,
      weight: data.weight,
      groupId: data.groupId,
      managerId: session.user.profileId,
      parents: data.parents,
    });

    if (error || !member) {
      console.error("CREATE MEMBER ERROR:", error);

      if (uploadedPath) {
        await deleteMemberPhoto(uploadedPath);
        uploadedPath = null;
      }

      const status =
        error?.code === "23505" ? 409 : error?.code === "42501" ? 403 : 500;

      return Response.json(
        {
          error:
            error?.code === "23505"
              ? "Email roditelja već postoji."
              : error?.message || "Član nije uspješno kreiran.",
        },
        { status },
      );
    }

    uploadedPath = null;

    return Response.json(
      {
        success: true,
        member,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST MEMBER ERROR:", error);

    if (uploadedPath) {
      await deleteMemberPhoto(uploadedPath);
    }

    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Došlo je do nepoznate greške.",
      },
      { status: 500 },
    );
  }
}
