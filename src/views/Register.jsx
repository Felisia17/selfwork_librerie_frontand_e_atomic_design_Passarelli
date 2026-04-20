import { useContext, useState } from "react";
import { UserContext } from "../components/content/UserContext";
// import { useNavigate } from "react-router";
import {useForm} from "react-hook-form";

export default function Register(){

    // const {register} = useContext(UserContext);
    const {register, handleSubmit, formState:{errors}} = useForm();
    const {sign_in} = useContext(UserContext);
    // const [userName, setUserName] = useState();
    // const [userEmail, setUserEmail] = useState();
    const showData = (data)=>console.log(data);
    
    

    // const handleChange = (e)=>{
    //     if(e.target.id === 'name'){
    //         setUserName(e.target.value);
        
    //     }else if(e.target.id === 'email'){
    //         setUserEmail(e.target.value);
    //     }
    // }
//per non far ricariare la pagina
    // const handleSubmit = (e)=>{
    //     e.preventDefault();
    //     if(userName, userEmail){
    //         register({name: userName, email:userEmail});
    //     }
        
    // }
    return (
    <main id="form_section">
        <form id="custom_form" onSubmit={handleSubmit(showData)}>
            <input 
                className="register_input"
                type="text"
                placeholder="Inserisci il tuo nome"
                // id="name"
                // onChange={handleChange}
                {...register('username', {required:"Questo campo deve essere compilato", maxLength: 50 })}
            />
            {errors.username && <p> {errors.username.message}</p>}

            <input
                type="email"
                placeholder="Inserisci la tua email"
                // id="email"
                // onChange={handleChange}
                {...register('email', {required:"Questo campo deve essere compilato", maxLength: 50 })}
            />
            {errors.username && <p> {errors.email.message}</p>}

            <input
                type="password"
                placeholder="Inserisci la tua password"
                // id="password"
                // onChange={handleChange}
                {...register('password', {required:"Questo campo deve essere compilato"})}
                />
                {errors.username && <p> {errors.email.message}</p>}
            <button type="submit" id="form_btn">
                Registrati
            </button>
        </form>
    </main>



);
}