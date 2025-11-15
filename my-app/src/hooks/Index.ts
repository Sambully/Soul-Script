import axios from "axios";
import { useEffect, useState } from "react"
import { BACKEND_URL } from "../config";
export type Blog={
    title : string,
    content : string,
    id : number ,
    author : {
        name : string
    }
}

export const useBlogid = ({id}  :{id : string})=>{
    const [loading,setloading] =useState(true);
    const [blog , setblog] = useState<Blog>();
    useEffect(()=>{
        axios.get(`${BACKEND_URL}/api/v1/blog/${id}`,{
            headers : {
                Authorization : localStorage.getItem("token")
            }
        }).then(response=>{
            setblog(response.data.blog)
            setloading(false)
        })
    } , []);
    return{
        loading ,
        blog
    }
}
export const useBlog = () => {
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const response = await axios.get(`${BACKEND_URL}/api/v1/blog/bulk`);

        setBlogs(response.data.blogs);
      } catch (err) {
        console.error("Failed to fetch blogs:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  return { loading, blogs };
};
