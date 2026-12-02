import { supabaseAdmin } from "../supabase/admin";

const supabase = supabaseAdmin;

const BUCKET = "member-photos";

export async function uploadMemberPhoto(file: File, groupId: number) {
  const extensions: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };

  const extension = extensions[file.type];

  if (!extension) {
    return {
      path: null,
      error: new Error("Nepodržan format fotografije."),
    };
  }

  const filePath = `${groupId}/${crypto.randomUUID()}.${extension}`;

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .upload(filePath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    return { path: null, error };
  }

  return { path: data.path, error: null };
}

export async function deleteMemberPhoto(path: string) {
  const { error } = await supabase.storage.from(BUCKET).remove([path]);

  if (error) {
    console.error("DELETE MEMBER PHOTO ERROR:", error);
  }
}

export async function getMemberPhotoUrl(path: string) {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(path, 60 * 60);

  if (error) {
    console.error("GET MEMBER PHOTO URL ERROR:", error);
    return null;
  }

  return data.signedUrl;
}
