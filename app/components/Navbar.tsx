import Image from "next/image"
import Link from "next/link"


export const Navbar=()=>{

    const links=[
        {
            href:"/guide",
            title:"Guide"
        },
        {
            href:"/pricing",
            title:"Pricing"
            
        },
        {
            href:"/login",
            title:"Login"
        }
    ]
    return(
     <div className="flex items-center justify-between py-4 px-4">
        <Link href="/">
        <Image
         src="/logo.svg"
         draggable={false}
         loading="lazy"
          height={100}
           width={100}
            alt="logo"/>
</Link>
<div className="flex items-center gap-8">
    {links.map((link,index)=>(
        <Link href={link.href} key={index} className="text-neutal-800 font-medium hover:text-neutral-500 transition duration-200">
{link.title}
</Link>

))}

<button className="bg-[#2579F4] px-4 py-4 rounded-lg text-white font-bold shadow-lg text-shadow-md tracking-wide">Start free trial</button>


</div>

               
    </div>

    )
}