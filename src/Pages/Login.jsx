import axios from "axios";

export default function Login(){
  const login = async()=>{
    await axios.post("http://localhost:5000/api/auth/login",{
      email:"test@test.com",
      password:"123456"
    });
    alert("Logged in");
  };

  return(
    <button onClick={login} className="bg-blue-500 text-white p-2">
      Login
    </button>
  );
}

