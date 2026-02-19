import { Button, Input } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { schema } from "../Schema/LoginSchema";
import { sendLoginData } from "../Services/AuthServices";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { UserContext } from "../Context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const {setIsLogin}= useContext(UserContext);
  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      password: "",
      email: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  async function signIn(userData) {
    setLoading(true);
    const response = await sendLoginData(userData);
    setLoading(false);
    if (response.message) {
      localStorage.setItem('token',response.token);
      setIsLogin(response.token);
      navigate("/");
    } else {
      setApiError(response.error);
    }
  }

  return (
    <>
      <div className=" min-w-md bg-white shadow-2xl rounded-2xl py-8 px-6">
        <h2 className="text-center text-2xl">Login Now</h2>
        <form
          onSubmit={handleSubmit(signIn)}
          className="flex flex-col gap-4 mt-5"
        >
          <Input
            label="Email"
            type="email"
            variant="bordered"
            {...register("email")}
            errorMessage={errors.email?.message}
            isInvalid={Boolean(errors.email) && touchedFields.email}
          />
          <Input
            label="Password"
            type="password"
            variant="bordered"
            {...register("password")}
            errorMessage={errors.password?.message}
            isInvalid={Boolean(errors.password) && touchedFields.password}
          />
          <Button color="default" isLoading={loading} type="submit" className="text-xl">
            Login
          </Button>
          <div className="text-center">
            Don't have an account? <Link to={'/signup'} className="text-blue-600 font-medium">Sign Up</Link>
          </div>
          {apiError&& <span className="text-center text-red-700">{apiError}</span>}
        </form>
      </div>
    </>
  );
}
