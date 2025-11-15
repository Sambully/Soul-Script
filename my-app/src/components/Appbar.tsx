import { Link } from "react-router-dom"
import { Avatar } from "./Blogcard"

export const Appbar =()=>{
    return <div className=" cursor-pointer border-b border-slate-400 flex justify-between px-10 py-2 mb-4">
            <Link to={'/blogs'}><div className="font-bold">SoulScript</div></Link>
            <div className="flex">
                <Link to={'/publish'}><div className="pr-2"><button type="button" className="text-body bg-green-300 box-border border border-default-medium hover:bg-green-400 hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-full text-sm px-5 py-0.5 focus:outline-none">Post</button></div></Link>
                <div><Avatar name={"Samarth Pal"} /></div>
            </div>

    </div>
}