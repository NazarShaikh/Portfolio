import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import projects from "../data/projects";
export default function Projects(){


return(

<section
id="projects"
className="
py-24
"
>


<div className="
max-w-7xl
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

Projects

</motion.h2>






<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
">



{

projects.map((project,index)=>(



<motion.div

key={index}

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:.6,
delay:index*.1
}}

whileHover={{
y:-10
}}

className={`
rounded-3xl
p-7
bg-white/5
backdrop-blur-xl
border
border-white/10
hover:border-cyan-400
transition

${project.featured ? "lg:col-span-3" : ""}
`}

>




{

project.featured &&

<div className="
text-cyan-400
font-semibold
mb-3
">

⭐ Featured Project

</div>

}




<h3 className="
text-2xl
font-bold
mb-4
">

{project.title}

</h3>



<p className="
text-gray-400
leading-7
mb-6
">

{project.description}

</p>





<div className="
flex
flex-wrap
gap-3
mb-6
">


{

project.tags.map((tag,i)=>(


<span

key={i}

className="
px-3
py-1
rounded-full
text-sm
bg-cyan-400/10
text-cyan-300
border
border-cyan-400/20
"

>

{tag}

</span>


))

}


</div>





<div className="
flex
gap-4
">


{

project.github && (

<a

href={project.github}

target="_blank"

rel="noopener noreferrer"

className="
flex
items-center
gap-2
px-4
py-2
rounded-xl
border
border-white/20
hover:border-cyan-400
transition
"

>

<FaGithub size={18}/>

GitHub

</a>

)

}





{

project.demo && (

<a

href={project.demo}

target="_blank"

rel="noopener noreferrer"

className="
flex
items-center
gap-2
px-4
py-2
rounded-xl
bg-cyan-500
text-black
hover:scale-105
transition
"

>

<ExternalLink size={18}/>

Live Demo

</a>

)

}



</div>





</motion.div>


))


}



</div>


</div>


</section>


)

}