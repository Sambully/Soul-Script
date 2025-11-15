import { Blog } from "../hooks/Index"
import { Appbar } from "./Appbar"
import { Avatar } from "./Blogcard"

export const Fullblog = ({blog}:{blog:Blog})=>{
    return <div>
        <Appbar/>
        <div className="flex justify-center">
        <div className="grid grid-cols-12 px-10 max-h-2xl">
        <div className="col-span-8">
            <div className="font-extrabold text-5xl pt-10">{blog.title}</div>
            <div className="text-slate-500 py-2">Posted on Someday</div>
            <div className="">{blog.content}</div>
        </div>
        <div className="col-span-4 ">
            <div className="text-slate-600">Writer</div>
           <div className="flex ">
            <div className="pr-2"><Avatar name={blog.author.name || "Anonomus"}/></div>
            <div>
                <div className="text-xl font-bold">{blog.author.name || "Ananomus"}</div>
                <div className="pt-2 text-slate-500">A SoulScripter writes their thoughts and shows it to public</div>
            </div>

           </div>
        </div>
    </div>
    </div>
    </div>
}