import * as argon2 from "argon2";

const options: argon2.HashOptions = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
};

async function hashPassword(plainPassword: string): Promise<string> {
  try {
    const hash = await argon2.hash(plainPassword, options);
    return hash;
  } catch (err) {
    throw Error(`Error hashing password: ${err}`);
  }
}

async function verifyPassword(
  storedHash: string,
  plainPassword: string,
): Promise<boolean> {
  try {
    if (await argon2.verify(storedHash, plainPassword)) {
      console.log(true);
      return true;
    } else {
      return false;
    }
  } catch (err) {
    console.error("Internal verification failure:", err);
    return false;
  }
}

export { hashPassword, verifyPassword };
