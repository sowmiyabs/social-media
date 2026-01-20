import axios from "axios";

export default function Register(){
  const register = async()=>{
    await axios.post("http://localhost:5000/api/auth/register",{
      username:"test",
      email:"test@test.com",
      password:"123456"
    });
    alert("Registered");
  };

  return(
    <button onClick={register} className="bg-green-500 text-white p-2">
      Register
    </button>
  );
}
