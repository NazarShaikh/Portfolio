import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";


export default function Navbar(){

const [open,setOpen] = useState(false);


const navLinks = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Contact"
];


return (

<motion.nav

initial={{y:-100}}
animate={{y:0}}
transition={{duration:0.6}}

className="
fixed
top:0
left:0
w-full
z-50
bg-[#020617]/70
backdrop-blur-xl
border-b
border-white/10
"

>


<div className="
max-w-7xl
mx-auto
px-6
py-4
flex
items-center
justify-center
">


{/* Desktop Navigation */}

<div className="
hidden
md:flex
items-center
gap-10
">


{

navLinks.map((item)=>(


<motion.a

key={item}

href={`#${item.toLowerCase()}`}

whileHover={{
scale:1.08
}}

className="
text-gray-300
hover:text-cyan-400
transition
duration-300
relative
group
"

>

{item}


<span

className="
absolute
left-0
-bottom-2
w-0
h-[2px]
bg-cyan-400
group-hover:w-full
transition-all
duration-300
"

/>


</motion.a>


))

}


</div>



{/* Mobile Menu Button */}

<button

className="
md:hidden
absolute
right-6
text-white
"

onClick={()=>setOpen(!open)}

>

{

open ?

<X size={28}/>

:

<Menu size={28}/>

}


</button>


</div>



{/* Mobile Menu */}


{

open &&

<motion.div

initial={{
opacity:0,
y:-20
}}

animate={{
opacity:1,
y:0
}}

className="
md:hidden
px-6
pb-6
flex
flex-col
items-center
gap-5
bg-[#020617]
"

>


{

navLinks.map((item)=>(


<a

key={item}

href={`#${item.toLowerCase()}`}

onClick={()=>setOpen(false)}

className="
text-gray-300
hover:text-cyan-400
"

>

{item}

</a>


))

}


</motion.div>


}


</motion.nav>


)

}