import { useContext } from "react";
import { UserContext } from "../components/content/UserContext";
import { useForm } from "react-hook-form";

export default function Register() {

    const { registerUser } = useContext(UserContext);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const onSubmit = (data) => {
        registerUser(data);

        console.log("Utente registrato:", data);
    };

return (
<main className="flex items-center justify-center min-h-screen bg-base-200">

  <form onSubmit={handleSubmit(onSubmit)} className="card w-96 bg-base-100 shadow-xl p-6 flex flex-col gap-4">

    <h2 className="text-2xl font-bold text-center">Registrazione</h2>

    <input type="text" placeholder="Inserisci il tuo nome"
      className="input input-bordered w-full"
      {...register("username",{required:"Campo obbligatorio",maxLength:{value:50,message:"Massimo 50 caratteri"}})}
    />

    {errors.username && <p className="text-error text-sm">{errors.username.message}</p>}

    <input type="email" placeholder="Inserisci la tua email"
      className="input input-bordered w-full"
      {...register("email",{required:"Campo obbligatorio",maxLength:{value:50,message:"Massimo 50 caratteri"}})}
    />

    {errors.email && <p className="text-error text-sm">{errors.email.message}</p>}

    <input type="password" placeholder="Inserisci la tua password"
      className="input input-bordered w-full"
      {...register("password",{required:"Campo obbligatorio",maxLength:{value:50,message:"Massimo 50 caratteri"}})}
    />

    {errors.password && <p className="text-error text-sm">{errors.password.message}</p>}

    <button type="submit" className="btn btn-warning w-full">
      Registrati
    </button>

  </form>

</main>
);
}