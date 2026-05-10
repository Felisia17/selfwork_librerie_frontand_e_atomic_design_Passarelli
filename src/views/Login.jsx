
import { useForm } from "react-hook-form";

export default function Login() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const showData = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(showData)} className="card w-96 mx-auto mt-10 p-6 bg-base-200 shadow-xl flex flex-col gap-4">

      <h2 className="text-2xl font-bold text-center ">Login</h2>

      <div>
        <label className="text-sm">Email</label>
        <input type="email" placeholder="Inserisci la tua email"
          className="input input-bordered w-full"
          {...register("email", {
            required: "Campo obbligatorio",
            maxLength: { value: 50, message: "Massimo 50 caratteri" }
          })}
        />
        {errors.email && <p className="text-error text-sm">{errors.email.message}</p>}
      </div>

      <div>
        <label className="text-sm">Password</label>
        <input type="password" placeholder="Inserisci la tua password"
          className="input input-bordered w-full"
          {...register("password", {
            required: "Campo obbligatorio",
            maxLength: { value: 50, message: "Massimo 50 caratteri" }
          })}
        />
        {errors.password && <p className="text-error text-sm">{errors.password.message}</p>}
      </div>

      <button type="submit" className="btn btn-warning w-full">
        LOGIN
      </button>

    </form>
  );
}