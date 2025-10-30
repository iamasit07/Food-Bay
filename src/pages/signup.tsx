import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [passwordValidation, setPasswordValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  });

  useEffect(() => {
    const length = password.length >= 6;
    const uppercase = /[A-Z]/.test(password);
    const lowercase = /[a-z]/.test(password);
    const number = /[0-9]/.test(password);
    const specialChar = /[!@#$%^&*]/.test(password);

    setPasswordValidation({
      length,
      uppercase,
      lowercase,
      number,
      specialChar,
    });
  }, [password]);

  const handleSignUp = async () => {
    setError(null);

    const allRequirementsMet = Object.values(passwordValidation).every(
      (value) => value
    );

    if (!allRequirementsMet) {
      setError("Password does not meet all requirements.");
      return;
    }

    const user = {
      firstName,
      lastName,
      email,
      password,
    };

    const response = await axios.post(
      "http://localhost:5000/api/users/signup",
      user
    );

    if (response.status === 201) {
      // Signup successful, redirect to signin page
      window.location.href = "/signin";
    } else {
      setError("Signup failed. Please try again.");
    }
  };

  const ValidationItem = ({
    isValid,
    text,
  }: {
    isValid: boolean;
    text: string;
  }) => (
    <div className="text-xs flex items-center gap-2">
      <div
        className={`text-xs h-4 w-4 border-2 rounded-sm flex items-center justify-center ${
          isValid
            ? "bg-green-500 border-green-500"
            : "bg-transparent border-gray-300"
        }`}
      >
        {isValid && (
          <svg
            className="text-xs w-3 h-3 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </div>
      <span className="text-xs text-gray-700">{text}</span>
    </div>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Sign Up to your account</CardTitle>
          <CardDescription>
            Enter your email below to create a new account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input
                    id="first-name"
                    type="text"
                    placeholder="John"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input
                    id="last-name"
                    type="text"
                    placeholder="Doe"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="text-sm grid gap-2">
                <div>Password requirements:</div>
                <div className="flex flex-col gap-2">
                  <ValidationItem
                    isValid={passwordValidation.length}
                    text="At least 6 characters"
                  />
                  <ValidationItem
                    isValid={passwordValidation.uppercase}
                    text="One uppercase letter (A-Z)"
                  />
                  <ValidationItem
                    isValid={passwordValidation.lowercase}
                    text="One lowercase letter (a-z)"
                  />
                  <ValidationItem
                    isValid={passwordValidation.number}
                    text="One number (0-9)"
                  />
                  <ValidationItem
                    isValid={passwordValidation.specialChar}
                    text="One special character (!@#$%^&*)"
                  />
                </div>
              </div>
            </div>
            {error && (
              <>
                <Separator className="my-3" />
                <p className="text-red-500 text-sm mt-2">{error}</p>
              </>
            )}
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full" onClick={handleSignUp}>
            Sign Up
          </Button>
          <Button variant="outline" className="w-full h-10">
            Sign Up with Google
          </Button>
        </CardFooter>
        <Separator className="my-3" />
        <CardTitle className="flex justify-center">
          <CardDescription className="pt-2">
            Already have an account?
          </CardDescription>
          <CardAction>
            <Link to="/signin">
              <Button variant="link">Sign In</Button>
            </Link>
          </CardAction>
        </CardTitle>
      </Card>
    </div>
  );
};

export default Signup;
