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
        <main id="form_section">

            <form id="custom_form" onSubmit={handleSubmit(onSubmit)}>

                <input type="text" placeholder="Inserisci il tuo nome"
                    {...register("username", {
                        required: "Campo obbligatorio",  maxLength: {
                            value: 50,
                            message: "Massimo 50 caratteri"
                        }
                       
                    })}/>

                {errors.username &&
                    <p>{errors.username.message}</p>
                }

                <input type="email" placeholder="Inserisci la tua email"
                    {...register("email", {
                        required: "Campo obbligatorio",  maxLength: {
                            value: 50,
                            message: "Massimo 50 caratteri"
                        }
                    })}/>

                {errors.email &&
                    <p>{errors.email.message}</p>
                }

                <input type="password" placeholder="Inserisci la tua password"
                    {...register("password", {
                        required: "Campo obbligatorio",  maxLength: {
                            value: 50,
                            message: "Massimo 50 caratteri"
                        }
})}/>

                {errors.password &&
                    <p>{errors.password.message}</p>
                }
                
<button type="submit">Registrati</button>

            </form>
</main>
    );
}