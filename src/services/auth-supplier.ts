import bcrypt from "bcrypt";
import { prisma } from "../prisma/client";
import { signToken } from "../utils/jwt";

export const registerSupplier = async (
  name: string,
  email: string,
  password: string
) => {
  const hashed = await bcrypt.hash(password, 10);

  const supplier = await prisma.supplier.create({
    data: { name, email, password: hashed },
  });
  return { id: supplier.id, name: supplier.name, email: supplier.email };
};

export const loginSupplier = async (email: string, password: string) => {
  const supplier = await prisma.supplier.findUnique({ where: { email } });
  if (!supplier) throw new Error("supplier not found");

  const isMatch = await bcrypt.compare(password, supplier.password);
  if (!isMatch) throw new Error("Wrong Password");

  const token = signToken({ id: supplier.id, role: supplier.role });
  return { token };
};
