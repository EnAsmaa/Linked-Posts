 import * as zod from "zod";

 
 
 export const schema = zod
    .object({
      name: zod
        .string()
        .nonempty("Name is required")
        .min(3, "Name must be at least 3 character")
        .max(20, "Name must be at most 20 character"),
      email: zod
        .string()
        .nonempty("Email is required")
        .regex(
          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          "Invalid email"
        ),
      password: zod
        .string()
        .nonempty("Password is required")
        .regex(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/,
          "Invalid Password"
        ),
      rePassword: zod.string().nonempty("RePassword is required"),
      dateOfBirth: zod.coerce
        .date("DateOfBirth is required")
        .refine((value) => {
          const year = value.getFullYear();
          const newDate = new Date();
          const diff = newDate - year;

          return diff >= 18;
        }, "Age must be greater than 18"),
      gender: zod.string().nonempty("Gender is required"),
    })
    .refine((data) => data.password === data.rePassword, {
      path: ["rePassword"],
      message: "Password does not match",
    });