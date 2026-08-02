import { motion } from "framer-motion";
import { Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";


export default function Contact(){


const contacts=[

{
icon:<Mail size={30}/>,
title:"Email",
value:"mailto:shaikhnazar265@gmail.com",
link:"mailto:shaikhnazar265@gmail.com"
},


{
icon:<FaGithub size={30}/>,
title:"GitHub",
value:"github.com/NazarShaikh",
link:"https://github.com/NazarShaikh"
},


{
icon:<FaLinkedin size={30}/>,
title:"LinkedIn",
value:"linkedin.com/in/yourprofile",
link:"https://www.linkedin.com/in/nazar-shaikh-197003293/"
}

];



return(

<section
id="contact"
className="
py-24
"
>


<div className="
max-w-5xl
mx-auto
px-6
">



<motion.h2

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

className="
text-5xl
font-bold
text-center
mb-16
"

>

Contact Me

</motion.h2>





<div className="
grid
md:grid-cols-3
gap-8
">



{

contacts.map((item,index)=>(


<motion.a

key={index}

href={item.link}

whileHover={{
y:-10
}}

className="
p-8
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
hover:border-cyan-400
text-center
transition
"

>


<div className="
flex
justify-center
text-cyan-400
mb-5
">

{item.icon}

</div>



<h3 className="
text-xl
font-bold
">

{item.title}

</h3>



<p className="
text-gray-400
mt-3
text-sm
">

{item.value}

</p>



</motion.a>


))


}


</div>





{/* Resume */}


<motion.a

whileHover={{
scale:1.05
}}

className="
mt-12
mx-auto
w-fit
flex
items-center
gap-3
px-8
py-4
rounded-xl
bg-cyan-500
text-black
font-semibold
"

href="#"

>


<FileText size={20}/>

Download Resume


</motion.a>



</div>


</section>

)

}