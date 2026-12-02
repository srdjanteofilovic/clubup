import * as z from "zod";
import libphonenumber from "google-libphonenumber";

const phoneUntil = libphonenumber.PhoneNumberUtil.getInstance();

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MIN_DIMENSIONS = { width: 200, height: 200 };
const MAX_DIMENSIONS = { width: 4096, height: 4096 };
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

// Parent Form schema
export const CreateParentSchema = z.object({
  firstName: z.string().min(2, "Unesite ime"),
  lastName: z.string().min(2, "Unesite prezime"),
  email: z.string().email("Unesite ispravan email"),
  phone: z.string().min(6, "Unesite broj telefona"),
});

export type CreateParentData = z.infer<typeof CreateParentSchema>;

// MEMBERPARENT id
export const MemberParentSchema = CreateParentSchema.extend({
  id: z.string().uuid().nullable(),
});

export type MemberParentData = z.infer<typeof MemberParentSchema>;

// Member Form schema
export const CreateMemberFormSchema = z.object({
  firstName: z.string().min(1, "Ime je obavezno"),
  lastName: z.string().min(1, "Prezime je obavezno"),
  dateOfBirth: z.coerce
    .date({ error: "Datum rođenja je obavezan" })
    .refine(
      (date) => date <= new Date(),
      "Datum rođenja ne može biti u budućnosti",
    ),

  phone: z
    .string()
    .refine(
      (number) => {
        try {
          const phoneNumber = phoneUntil.parse(number);
          return phoneUntil.isValidNumber(phoneNumber);
        } catch {
          return false;
        }
      },
      { message: "Neispravan format broja telefona" },
    )
    .optional()
    .or(z.literal("")),
  profilePicture: z
    .instanceof(File, {
      message: "Izaberite profilnu sliku",
    })
    .refine(
      (file) => file.size <= MAX_FILE_SIZE,
      `Maksimalna veličina slike je ${formatBytes(MAX_FILE_SIZE)}`,
    )
    .refine(
      (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
      "Dozvoljeni formati su JPG, PNG i WEBP",
    )
    .refine(
      async (file) => {
        if (typeof window === "undefined") return true;

        return new Promise<boolean>((resolve) => {
          const reader = new FileReader();

          reader.onerror = () => resolve(false);

          reader.onload = (e) => {
            const img = new Image();

            img.onerror = () => resolve(false);

            img.onload = () => {
              resolve(
                img.width >= MIN_DIMENSIONS.width &&
                  img.height >= MIN_DIMENSIONS.height &&
                  img.width <= MAX_DIMENSIONS.width &&
                  img.height <= MAX_DIMENSIONS.height,
              );
            };

            if (typeof e.target?.result !== "string") {
              resolve(false);
              return;
            }

            img.src = e.target.result;
          };

          reader.readAsDataURL(file);
        });
      },
      {
        message: `Dimenzije slike moraju biti između ${MIN_DIMENSIONS.width}x${MIN_DIMENSIONS.height} i ${MAX_DIMENSIONS.width}x${MAX_DIMENSIONS.height} piksela.`,
      },
    )
    .optional(),
  groupId: z.coerce.number().int().positive("Morate izabrati grupu"),
  beltRank: z
    .enum([
      "",
      "White Belt",
      "High White Belt",
      "Yellow Belt",
      "High Yellow Belt",
      "Green Belt",
      "High Green Belt",
      "Blue Belt",
      "High Blue Belt",
      "Red Belt",
      "High Red Belt",
    ])
    .refine((value) => value !== "", { error: "Izaberite pojas člana" }),
  parents: z
    .array(MemberParentSchema)
    .max(2)
    .default([])
    .superRefine((data, ctx) => {
      const emailList = new Map<string, number>();

      data.forEach((parent, index) => {
        const email = parent.email.trim().toLowerCase();

        if (!email) return;

        if (emailList.has(email)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Ovaj email je već korišten kod drugog roditelja",
            path: [index, "email"],
          });
        } else {
          emailList.set(email, index);
        }
      });
    }),
  height: z.coerce.number().nonnegative("Visina mora biti pozitivna"),
  weight: z.coerce.number().nonnegative("Težina mora biti pozitivna"),
});

export type CreateMemberData = z.input<typeof CreateMemberFormSchema>;
// Manager From schema
export const CreateManagerFormSchema = z.object({
  firstName: z.string().min(1, "Ime je obavezno"),
  lastName: z.string().min(1, "Prezime je obavezno"),
  phoneNumber: z
    .string()
    .nonempty("Broj je obavezan")
    .refine(
      (number) => {
        try {
          const phoneNumber = phoneUntil.parse(number);
          return phoneUntil.isValidNumber(phoneNumber);
        } catch (err) {
          console.error(err);
          return false;
        }
      },
      { message: "Neispravan format broja " },
    ),

  email: z
    .string()
    .min(5, "E-mail adresa je obavezna")
    .email("Nepravilna email adresa"),
  password: z
    .string()
    .min(8, "Šifra mora imati najmanje 8 karaktera")
    .regex(/[A-Z]/, "Šifra moa imati najmanje jedno veliko slovo")
    .regex(/[0-9]/, "Šifra mora imati najmanje jedan broj"),
  confirmPassword: z.string().min(1, "Potvrda šifre je obavezna"),
  terms: z
    .boolean()
    .refine((val) => val === true, "Morate prihvatiti uslove korišćenja"),
});
// Manager From schema type
export type CreateManagerFormData = z.infer<typeof CreateManagerFormSchema>;

// Club From schema
export const CreateClubFormSchema = z.object({
  clubName: z.string().min(1, "Ime kluba je obavezno"),
  city: z.string().min(1, "Grad je obavezno"),
  clubEmail: z
    .string()
    .min(5, "E-mail adresa je obavezna")
    .email("Nepravilna email adresa"),
  address: z.string().nonempty("Adresa je obavezna"),
});

// Club From schema type
export type CreateClubFormData = z.infer<typeof CreateClubFormSchema>;

// Manager and Club shcema marged
export const CreateFormSchema = CreateManagerFormSchema.merge(
  CreateClubFormSchema,
).refine((data) => data.password === data.confirmPassword, {
  message: "Šifre se ne podudaraju",
  path: ["confirmPassword"],
});

// Manager and Club shcema types
export type CreateFormData = z.infer<typeof CreateFormSchema>;

// Login shcema

export const LoginSchema = z.object({
  email: z
    .string({ error: "Email je obavezan" })
    .min(5, "E-mail adresa je obavezna")
    .email("Nepravilna email adresa"),
  password: z.string({ error: "Šifra je obavezna" }),
});

export type LoginFormData = z.infer<typeof LoginSchema>;

export const GroupSchema = z.object({
  groupName: z.string().min(1, "Ime grupe je obavezno"),
  clubSelect: z.coerce.number().min(1, "Morate izabrati klub"),
});

export type CreateGroupData = z.infer<typeof GroupSchema>;
