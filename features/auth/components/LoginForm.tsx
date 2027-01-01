"use client";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { validationSchema } from "../utils/authUtils";
import { Eye, EyeOff, BookOpen } from "lucide-react";
import Image from "next/image";
import images from "@/features/auth/assets/login.webp";
import { loginUser, getAuthenticatedUser } from "@/api/auth";
import ErrorMessage from "@/components/ErrorMessage";   

export default function LoginForm() {
    const [alertText, setAlertText] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const formik = useFormik({
        initialValues: {
            username: "",
            password: "",
        },
        validationSchema,
        onSubmit: async (values, { setSubmitting }) => {
            setAlertText("");
            try{
                // Login with username and password
                const loginResponse = await loginUser(values);
                localStorage.setItem("access_token", loginResponse.accessToken);
                document.cookie = `access_token=${loginResponse.accessToken}; path=/; max-age=604800; SameSite=Lax`;

                const user = await getAuthenticatedUser();
                localStorage.setItem("auth_user", JSON.stringify(user));

                router.push("/home");
            }catch(error){
                if(axios.isAxiosError<{ message?: string }>(error)){
                    setAlertText("Invalid credentials. Please try again with valid credentials.");
                }else{
                    setAlertText("Something went wrong. Please try again.");
                }
                localStorage.removeItem("access_token");
                localStorage.removeItem("auth_user");
            }finally{
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">

            <div className="relative min-h-[300px] w-full overflow-hidden md:min-h-screen">
                //fill-size as per parent div //priority-high priority when page load it render    
                <Image src={images} alt="Login Hero Image" fill priority 
                    sizes="(max-width: 768px) 100vw, 50vw"//if screen w<=768px then image occupy 100% view port otherwise 50% viewport 
                    className="object-cover object-center"
                    placeholder="blur"/>
            </div>

            {/* Login Form Section */}
            <div className="mx-auto w-full max-w-md">
                <div className="mb-6 flex items-center justify-center gap-2">
                    <BookOpen className="h-8 w-8 text-primary dark:text-olive-300" />
                    <span className="text-5xl font-semibold text-primary dark:text-olive-100">
                        <span className="text-olive-600 dark:text-olive-400">Book</span>Nest
                    </span>
                </div>

                <div className="mb-8">
                    <h1 className="mb-2 flex justify-center text-3xl font-semibold text-primary dark:text-olive-100">
                        Log in
                    </h1>

                    <h2 className="mb-2 flex justify-center text-sm text-primary dark:text-olive-400">
                        Log in to explore our digital collection and manage your borrowed titles.
                    </h2>
                </div>

                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    {/* Username */}
                    <div> 
                        <label htmlFor="username"
                            className="mb-1.5 block text-sm font-medium text-primary dark:text-olive-200">
                            Username
                        </label>

                        <input id="username" name="username" type="text"
                            placeholder="Enter your username"
                            value={formik.values.username}
                            onChange={formik.handleChange} onBlur={formik.handleBlur}
                            className="w-full rounded-md border border-olive-300 bg-white px-3 py-3 text-sm outline-none placeholder:text-olive-500 focus:border-primary focus:ring-2 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100 dark:placeholder:text-slate-400 dark:focus:border-olive-500 dark:focus:ring-olive-500/20"/>

                        {formik.touched.username && formik.errors.username && (
                            <p className="mt-1 text-xs text-red-500 dark:text-red-400">
                                {formik.errors.username}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password"
                            className="mb-1.5 block text-sm font-medium text-primary dark:text-olive-200">
                            Password
                        </label>

                        <div className="relative">
                            <input id="password" name="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className="w-full rounded-md border border-olive-300 bg-white px-3 py-3 pr-11 text-sm outline-none placeholder:text-olive-500 focus:border-primary focus:ring-2 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-800 dark:text-olive-100 dark:placeholder:text-slate-400 dark:focus:border-olive-500 dark:focus:ring-olive-500/20"/>

                            <button type="button" onClick={() =>
                                    setShowPassword((previous) => !previous)
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-olive-500 hover:text-primary cursor-pointer dark:text-olive-400 dark:hover:text-olive-200">
                                {showPassword ? ( <EyeOff size={18} />) : ( <Eye size={18} />)}
                            </button>
                        </div>

                        {formik.touched.password && formik.errors.password && (
                            <p className="mt-1 text-xs text-red-500 dark:text-red-400">
                                {formik.errors.password}
                            </p>
                        )}
                    </div>

                    {/* Error Message */}
                    {alertText && (
                        <ErrorMessage message={alertText} />
                    )}

                    {/* Submit Button */}
                    <button type="submit" disabled={formik.isSubmitting}
                        className="mt-7 flex w-full items-center justify-center rounded-md bg-primary px-4 py-3 text-md font-bold text-white cursor-pointer hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 dark:bg-olive-700 dark:hover:bg-olive-600">
                        {formik.isSubmitting ? "Logging in..." : "Log In"}
                    </button>
                </form>
            </div>
        </div>
    );
}
