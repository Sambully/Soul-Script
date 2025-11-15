import { ChangeEvent, useState } from "react";
import { Link,  useNavigate } from "react-router-dom"
import {SigninInput, SignupInput} from "../../../Common/src/zod"
import axios from 'axios';
import { BACKEND_URL } from "../config";


export const Auth = ({type} : {type : 'signup' | 'signin'})=>{
    const [postinput,setpostinput] = useState<SignupInput | SigninInput>({
        name : "",
        username : "",
        password : ""
    })

    const navigation = useNavigate();
    async function sendreq(){
    try{
        const response=await axios.post(`${BACKEND_URL}/api/v1/user/${type==='signup'?"signup":"signin"}` , postinput);
        const jwt = response.data;
        localStorage.setItem('token' , jwt.jwt);
        navigation("/blogs")
    }catch(err){
        alert("Error while signing up")
    }
    }
    return <div className="h-screen flex justify-center flex-col">
        <div className="flex justify-center">
            <div>
                <div>
                <div className="text-3xl font-bold">
                    {type==="signup"?"Create an account" : "Log into Account"} 
                </div>
                <div className="max-w-md flex justify-center font-light text-slate-600">
                    {type==="signup" ?" Already have an account ?" : "Dont have an Account ?"}  
                    <Link to={type==="signup"?'/signin' : '/signup'} className="underline pl-2">{type==="signup" ? "Login" : "Signup"}</Link>
                </div>
            </div>
             <div>
                {type==="signup" ? <Labledinput lable="Name" placeholder="Samarth Pal..." onChange={(e)=>{
                    setpostinput({
                        ...postinput,
                        name : e.target.value
                    })
            }} /> : ""}
          <Labledinput lable="Username" placeholder="sam123@gmail.com" onChange={(e)=>{
                    setpostinput({
                        ...postinput,
                        username : e.target.value
                    })
            }} />
            <Labledinput lable="Password" type="password" placeholder="Your password" onChange={(e)=>{
                    setpostinput({
                        ...postinput,
                        password : e.target.value
                    })
            }} />
            <div>
                <button onClick={sendreq} type="button" className="mt-5 w-full py-2.5 px-5 me-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">{type==="signup"?"Signup" : "Signin"}</button>
            </div>
             </div>
             </div>
             
        </div>
        
    </div>
}
interface LabedledInput{
    lable : string ;
    placeholder  : string;
    onChange : (e : ChangeEvent<HTMLInputElement>)=>void ;
    type? : string
}
 function Labledinput({lable , placeholder , onChange ,type} : LabedledInput){
    return <div>
        <div>
            <label  className="block mb-2 text-sm font-medium text-gray-900 dark:text-black">{lable}</label>
            <input onChange={onChange} type={type || "text"} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder={placeholder} required />
        </div>
    </div>
 }
