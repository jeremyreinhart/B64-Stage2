import bcrypt from "bcrypt";
import { prisma } from "../prisma/client";
import { signToken } from "../utils/jwt";

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  profile: string
) => {
  const hashed = await bcrypt.hash(password, 10);

  const supplier = await prisma.user.create({
    data: { name, email, password: hashed, profile },
  });
  return {
    id: supplier.id,
    name: supplier.name,
    email: supplier.email,
    profile: profile,
  };
};

export const loginUser = async (email: string, password: string) => {
  const supplier = await prisma.user.findUnique({ where: { email } });
  if (!supplier) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, supplier.password);
  if (!isMatch) throw new Error("Wrong Password");

  const token = signToken({ id: supplier.id, role: supplier.role });
  return { token };
};
