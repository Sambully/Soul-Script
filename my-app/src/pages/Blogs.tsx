import { Appbar } from "../components/Appbar"
import { Blogcard } from "../components/Blogcard"
import { useBlog } from "../hooks/Index"


export const Blogs =()=>{
    const {loading , blogs} = useBlog();
    if(loading){
        return <div className="flex items-center justify-center w-56 h-56 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
            <div className="px-3 py-1 text-xs font-medium leading-none text-center text-blue-800 bg-blue-200 rounded-full animate-pulse dark:bg-blue-900 dark:text-blue-200">loading...</div>
        </div>

    }
 return <div>
    <Appbar/>
    <div className="flex justify-center">
    <div>
    {blogs.length==0 ?  (<div>"No Post available"</div>) : blogs.map(blog=><Blogcard
        id = {blog.id} 
        authername={blog.author.name || "Anonymus"}
        title={blog.title}
        pubdate={"Someday"}
        content={blog.content}
        />)}
    </div></div>
 </div>  
}
