import { Button, Input, Select, SelectItem } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { path } from "framer-motion/client";
import { useForm } from "react-hook-form";
import { sendRegisterData } from "../Services/AuthServices";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../Schema/RegisterSchema";
export default function SignUp() {
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  async function postData(userData) {
    setLoading(true);
    const response = await sendRegisterData(userData);
    setLoading(false);
    console.log(response);

    if (response?.message) {
      navigate("/login");
    } else {
      setApiError(response?.error);
    }
  }

  return (
    <>
      <div className="min-w-md bg-white rounded-2xl py-8 px-6 shadow-2xl">
        <h2 className="text-2xl text-center mb-5">Register Now</h2>
        <form
          className="flex flex-col gap-5 "
          onSubmit={handleSubmit(postData)}
        >
          <Input
            variant={"bordered"}
            label="Name"
            type="text"
            {...register("name")}
            errorMessage={errors.name?.message}
            isInvalid={Boolean(errors.name && touchedFields.name)}
          />
          <Input
            variant={"bordered"}
            label="Email"
            type="email"
            {...register("email")}
            errorMessage={errors.email?.message}
            isInvalid={Boolean(errors.email && touchedFields.email)}
          />
          <Input
            variant={"bordered"}
            label="Password"
            type="password"
            {...register("password")}
            errorMessage={errors.password?.message}
            isInvalid={Boolean(errors.password && touchedFields.password)}
          />
          <Input
            variant={"bordered"}
            label="RePassword"
            type="password"
            {...register("rePassword")}
            errorMessage={errors.rePassword?.message}
            isInvalid={Boolean(errors.rePassword && touchedFields.rePassword)}
          />
          <div className="flex gap-4">
            <Input
              variant={"bordered"}
              label="DateOfBirth"
              type="date"
              {...register("dateOfBirth")}
              errorMessage={errors.dateOfBirth?.message}
              isInvalid={Boolean(
                errors.dateOfBirth && touchedFields.dateOfBirth
              )}
            />
            <Select
              variant={"bordered"}
              label="Select your gender"
              {...register("gender")}
              errorMessage={errors.gender?.message}
              isInvalid={Boolean(errors.gender && touchedFields.gender)}
            >
              <SelectItem key={"male"}>Male</SelectItem>
              <SelectItem key={"female"}>Female</SelectItem>
            </Select>
          </div>
          <Button isLoading={loading} type="submit" color="default">
            Sign Up
          </Button>
          <div className="text-center">
            Don't have an account?{" "}
            <Link to={"/login"} className="text-blue-600 font-medium">
              Sign In
            </Link>
          </div>
          {apiError && (
            <span className="text-center text-red-700">{apiError}</span>
          )}
        </form>
      </div>
    </>
  );
}
