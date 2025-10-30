import axios from "axios";
import { z } from "zod";

const SignInCheck = async (data: { email: string; password: string }) => {
  const { email, password } = data;
  const emailSchema = z.string().email();
  const passwordSchema = z
    .string()
    .min(6)
    .regex(/[A-Z]/)
    .regex(/[a-z]/)
    .regex(/[0-9]/)
    .regex(/[!@#$%^&*]/);

  try {
    emailSchema.parse(email);
    passwordSchema.parse(password);
    const response = await axios.post(
      "http://localhost:5000/api/users/signin",
      { email, password }
    );
    return response.data;
  } catch (error) {
    console.error("Validation error during sign-in:", error);
    throw error;
  }
};

export default SignInCheck;
