import Link from "next/link";
import { auth } from "../../_lib/auth";
import Image from "next/image";
import { signOutAction } from "../../_lib/actions/auth";
import Form from "../ui/Form";

async function NavigationMarketing() {
  const session = await auth();

  console.log(session);

  return (
    <nav className="hidden lg:block z-10">
      <div className="flex items-center justify-between mx-auto">
        <ul className="flex gap-16 md:gap-10 md:text-lg lg:gap-16 lg:text-2xl items-center font-medium">
          <li>
            <Link href="#about">About</Link>
          </li>

          <li>
            <Link href="#features">Features</Link>
          </li>

          <li>
            <Link href="#pricing">Pricing</Link>
          </li>

          <li>
            <Link href="#faq">FAQ</Link>
          </li>
          <Form action={signOutAction}>
            <button type="submit">Odjavi se</button>
          </Form>
          <li>
            {session?.user ? (
              <Link href="/dashboard">
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt="User image"
                    width={40}
                    height={40}
                    className="rounded-full"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>Profile</span>
                )}
              </Link>
            ) : (
              <div className="flex gap-6">
                <Link
                  href="/login"
                  className="bg-primary-700 px-6 py-2 rounded-lg text-white cursor-pointer"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="bg-primary-700 px-6 py-2 rounded-lg text-white cursor-pointer"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default NavigationMarketing;
