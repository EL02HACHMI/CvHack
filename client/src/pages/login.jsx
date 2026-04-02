import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const schema = z.object({
    email: z.string().email("Email invalide"),
    password: z.string().min(6, "Minimum 6 caractères"),
});

export default function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });

    const onSubmit = (data) => {
        console.log("Login data:", data);
        // API call ici plus tard
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                {/* Logo */}
                <h1 className="text-2xl font-bold text-center mb-6">
                    CvHack
                </h1>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

                    <div>
                        <Input label="Email" {...register("email")} />
                        {errors.email && (
                            <p className="text-red-500 text-sm">{errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <Input label="Mot de passe" type="password" {...register("password")} />
                        {errors.password && (
                            <p className="text-red-500 text-sm">{errors.password.message}</p>
                        )}
                    </div>

                    <Button type="submit">Se connecter</Button>
                </form>

                {/* Footer */}
                <p className="text-sm text-center mt-4 text-gray-500">
                    Pas de compte ? <span className="text-blue-600 cursor-pointer">Créer un compte</span>
                </p>
            </div>
        </div>
    );
}