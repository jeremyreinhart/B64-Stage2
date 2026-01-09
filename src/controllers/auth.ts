import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth";
import { registerSchema, loginSchema } from "../validation/auth";

export const handleRegister = async (req: Request, res: Response) => {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) {
      res.status(400).json({ message: error.message });
      return;
    }

    const { email, password } = req.body;
    const register = await registerUser(email, password);
    res.status(201).json({
      message: "Registration Successful",
      register,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
export const handleLogin = async (req: Request, res: Response) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) {
      res.status(400).json({ message: error.message });
      return;
    }

    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.status(200).json({
      message: "Login Succes",
      ...result,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
