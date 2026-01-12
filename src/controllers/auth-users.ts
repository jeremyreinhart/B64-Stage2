import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth-user";
import { registerSchemaUser, loginSchemaUser } from "../validation/auth-user";

export const handleRegister = async (req: Request, res: Response) => {
  try {
    const { error } = registerSchemaUser.validate(req.body);
    if (error) {
      res.status(400).json({ message: error.message });
      return;
    }

    if (!req.file) {
      res.status(400).json({ message: "No file Uploaded" });
      return;
    }

    const { name, email, password } = req.body;
    const profile = req.file.filename;
    const register = await registerUser(name, email, password, profile);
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
    const { error } = loginSchemaUser.validate(req.body);
    if (error) {
      res.status(400).json({ message: error.message });
      return;
    }

    const { email, password } = req.body;
    const login = await loginUser(email, password);
    res.status(200).json({
      message: "Login Succes",
      ...login,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
