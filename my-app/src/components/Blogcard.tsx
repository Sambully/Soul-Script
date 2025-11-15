import {Link} from  'react-router-dom'
interface Bloginputs{
    authername : string ;
    title : string ,
    content : string ,
    pubdate : string
    id : number
}
export const Blogcard = ({authername , title , content , pubdate , id}:Bloginputs)=>{
    return <Link to={`/blog/${id}`} ><div className="border-b border-slate-200 min-w-200 cursor-pointer">
             <div className="flex ">
            <Avatar name={authername}/>
            <div className="pl-2 font-semibold text-slate-600">{authername} </div>
            <div className="flex flex-col pt-2.5 pl-1 "><Circle/></div>
            <div className="pl-2  text-slate-600">{pubdate}</div>
        </div>
        <div className="text-3xl font-semibold">
            {title}
        </div>
        <div className="text-md font-thin">
            {content.slice(0,100)+"..."}
        </div>
        <div className="text-slate-600 text-sm pb-3">
            {`${Math.ceil(content.length / 100)} minute(s) read`}
        </div> 
        
    </div>
    </Link>
}

export function Avatar({name}:{name : string}){
    
return <div className="relative inline-flex items-center justify-center w-6 h-6 overflow-hidden bg-gray-600 rounded-full dark:bg-gray-600">
    <span className="font-medium text-white">{name[0]}</span>
</div>

}

function Circle(){
    return <div className="h-1.5  w-1.5 rounded-full bg-green-400"></div>
}