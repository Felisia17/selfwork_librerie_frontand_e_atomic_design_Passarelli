import { useContext, useState } from "react";
import { UserContext } from "../components/content/UserContext";
import { useNavigate } from "react-router";

export default function Register(){

    const {register} = useContext(UserContext);
    
    const [userName, setUserName] = useState();
    const [userEmail, setUserEmail] = useState();
    

    const handleChange = (e)=>{
        if(e.target.id === 'name'){
            setUserName(e.target.value);
        
        }else if(e.target.id === 'email'){
            setUserEmail(e.target.value);
        }
    }
//per non far ricariare la pagina
    const handleSubmit = (e)=>{
        e.preventDefault();
        if(userName, userEmail){
            register({name: userName, email:userEmail});
        }
        
    }
    return (
    <main id="form_section">
        <form id="custom_form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Inserisci il tuo nome"
                id="name"
                onChange={handleChange}
            />

            <input
                type="email"
                placeholder="Inserisci la tua email"
                id="email"
                onChange={handleChange}
            />

            <button type="submit" id="form_btn">
                Registrati
            </button>
        </form>
    </main>
);
}