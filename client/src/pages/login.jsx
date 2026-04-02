import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { api } from "../lib/api";

const schema = z.object({
    email: z.string().email("Email invalide"),
    password: z.string().min(6, "Minimum 6 caractères"),
});

export default function Login() {
    const [serverError, setServerError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data) => {
        setServerError("");
        setSuccessMessage("");

        try {
            const response = await api.post("/auth/login", data);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            setSuccessMessage(`Bienvenue ${response.data.user.name} !`);
            console.log("Login success:", response.data);
        } catch (error) {
            const message =
                error.response?.data?.message || "Une erreur est survenue";
            setServerError(message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold text-center mb-2">CvHack</h1>
                <p className="text-sm text-center text-gray-500 mb-6">
                    Connecte-toi à ton espace
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                    <div>
                        <Input label="Email" {...register("email")} />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <Input
                            label="Mot de passe"
                            type="password"
                            {...register("password")}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {serverError && <p className="text-red-500 text-sm">{serverError}</p>}

                    {successMessage && (
                        <p className="text-green-600 text-sm">{successMessage}</p>
                    )}

                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Connexion..." : "Se connecter"}
                    </Button>
                </form>

                <p className="text-sm text-center mt-4 text-gray-500">
                    Pas de compte ?{" "}
                    <Link to="/register" className="text-blue-600 hover:underline">
                        Créer un compte
                    </Link>
                </p>
            </div>
        </div>
    );
}