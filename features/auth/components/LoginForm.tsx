"use client";
import { useState } from "react";
import { useFormik } from "formik";
import { validationSchema } from "../utils/authUtils";
import { Eye, EyeOff, BookOpen } from "lucide-react";
import Image from "next/image";
import images from "@/features/auth/assets/login.webp";
import Router from "next/router";

export default function LoginForm() {
    const [alertText, setAlertText] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const {router} = Router;

    const formik = useFormik({
        initialValues: {
            username: "",
            password: "",
        },
        validationSchema,
        onSubmit: async (values, { setSubmitting }) => {
            setAlertText("");
            try{
               
            }catch{
                setAlertText("Invalid credentials. Please try again.");
            }finally{
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
            {/* Illustration Section */}
            <div className="relative min-h-[300px] w-full overflow-hidden md:min-h-screen">
                <Image src={images} alt="Login Hero Image"
                    fill priority
                    className="object-cover object-center"
                    placeholder="blur"
                />
            </div>

            {/* Login Form Section */}
            <div className="mx-auto w-full max-w-md">
                <div className="flex items-center justify-center gap-2 mb-8">
                    <BookOpen className="h-8 w-8 text-olive-700" />
                    <span className="text-5xl font-semibold text-olive-700">
                        <span className="text-olive-500">Book</span>Nest
                    </span>
                </div>

                <div className="mb-8">
                    <h1 className="mb-2 text-3xl flex justify-center font-semibold text-olive-700">
                        Log in
                    </h1>
                    <h2 className="mb-2 text-sm flex justify-center text-olive-700">Log in to explore our digital collection and manage your borrowed titles.</h2>
                </div>

                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    {/* Username */}
                    <div>
                        <label htmlFor="username"
                            className="mb-1.5 block text-sm font-medium text-olive-700">
                            Username 
                        </label>

                        <input id="username" name="username" type="text"
                            placeholder="Enter your username"
                            value={formik.values.username}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="w-full rounded-md border border-olive-300 bg-white px-3 py-3 text-sm outline-none placeholder:text-olive-500 focus:border-olive-700 focus:ring-2 focus:ring-olive-700/10"
                        />

                        {formik.touched.username && formik.errors.username && (
                            <p className="mt-1 text-xs text-red-500">
                                {formik.errors.username}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password"
                            className="mb-1.5 block text-sm font-medium text-olive-700">
                            Password
                        </label>

                        <div className="relative">
                            <input id="password" name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full rounded-md border border-olive-300 bg-white px-3 py-3 pr-11 text-sm outline-none placeholder:text-olive-500 focus:border-olive-700 focus:ring-2 focus:ring-olive-700/10"/>

                            <button type="button" onClick={() =>
                                    setShowPassword((previous) => !previous)
                                } className="absolute right-3 top-1/2 -translate-y-1/2 text-olive-500 hover:text-olive-700">
                                {showPassword ? ( <EyeOff size={18} />
                                ) : ( <Eye size={18} /> )}
                            </button>
                        </div>

                        {formik.touched.password && formik.errors.password && (
                            <p className="mt-1 text-xs text-red-500">
                                {formik.errors.password}
                            </p>
                        )}
                    </div>

                    {/* Error Message */}
                    {alertText && (
                        <p className="text-sm text-red-500">
                            {alertText}
                        </p>
                    )}

                    {/* Submit Button */}
                    <button type="submit" disabled={formik.isSubmitting}
                        className="mt-7 flex w-full items-center justify-center rounded-md bg-olive-700 px-4 py-3 text-md font-bold text-white  hover:bg-olive-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                        {formik.isSubmitting ? "Logging in..." : "Log In"}
                    </button>
                </form>
            </div>
        </div>
    );
}
