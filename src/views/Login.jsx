import {useForm} from "react-hook-form";


export default function Login(){

    const {register, handleSubmit } = useForm();
    const showData = (data)=> console.log(data);
    return(
        <>
            
            <form className="login" onSubmit={handleSubmit(showData)}>
                <div>
                    <label className="block_form">Email</label>
                    <input className="block_form" 
                    type="email" 
                    placeholder="Inserisci la tua email"
                        {...register("email", {required:true})}
                    />
                </div>

                <div>
                <label className="block_form">Password</label>
                    <input className="block_form" 
                    type="password" 
                    placeholder="Inserisci la tua password"
                        {...register("password", {required:true})}
                    />
                </div>

                <button type="submit" 
                className="block_form">LOGIN</button>
            </form>
        </>
    )
}