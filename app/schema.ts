import * as z from "zod";
import libphonenumber from "google-libphonenumber";

const phoneUntil = libphonenumber.PhoneNumberUtil.getInstance();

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

export type CreateManagerFormData = z.infer<typeof CreateManagerFormSchema>;

export const CreateClubFormSchema = z.object({
  clubName: z.string().min(1, "Ime kluba je obavezno"),
  city: z.string().min(1, "Grad je obavezno"),
  clubEmail: z
    .string()
    .min(5, "E-mail adresa je obavezna")
    .email("Nepravilna email adresa"),
  address: z.string().nonempty("Adresa je obavezna"),
});
export type CreateClubFormData = z.infer<typeof CreateClubFormSchema>;

export const CreateFormSchema = CreateManagerFormSchema.merge(
  CreateClubFormSchema,
).refine((data) => data.password === data.confirmPassword, {
  message: "Šifre se ne podudaraju",
  path: ["confirmPassword"],
});

export type CreateFormData = z.infer<typeof CreateFormSchema>;
