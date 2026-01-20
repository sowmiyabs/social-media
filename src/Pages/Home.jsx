import axios from "axios";
import {useEffect,useState} from "react";

export default function Home(){
  const [posts,setPosts]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);

  useEffect(()=>{
    axios.get("http://localhost:5000/api/posts")
    .then(res=>setPosts(res.data))
    .catch(err=>{
      setError(err.message);
      console.error("Error fetching posts:", err);
    })
    .finally(()=>setLoading(false));
  },[]);

  return(
    <div className="p-4">
      {loading && <p>Loading posts...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {posts.map(p=>(
        <div key={p._id} className="border p-2 mb-2">
          {p.text}
        </div>
      ))}
    </div>
  );
}

