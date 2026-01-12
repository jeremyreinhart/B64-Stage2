import { Request, Response } from "express";
import { registerSupplier, loginSupplier } from "../services/auth-supplier";
import { registerSchema, loginSchema } from "../validation/auth-supplier";

export const handleRegister = async (req: Request, res: Response) => {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) {
      res.status(400).json({ message: error.message });
      return;
    }
    const { name, email, password } = req.body;
    const register = await registerSupplier(name, email, password);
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
    const login = await loginSupplier(email, password);
    res.cookie("token", login, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      message: "Login Succes",
      ...login,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
