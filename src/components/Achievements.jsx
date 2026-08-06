import { motion } from "framer-motion";
import { Award, BookOpen, Trophy } from "lucide-react";
import { FaGithub } from "react-icons/fa";


export default function Achievements(){

const achievements=[




{
icon:<Award size={35}/>,
number:"01",
title:"Web Development",
description:"Certified in Full Stack Web Development"
},


{
icon:<Award size={35}/>,
number:"01",
title:"C Programming",
description:"Certified in C Language Fundamentals"
},


{
icon:<Award size={35}/>,
number:"01",
title:"Basics of AI",
description:"Certified in Artificial Intelligence Fundamentals"
}

];



return(

<section
id="achievements"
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

Achievements

</motion.h2>





<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
justify-center
max-w-5xl
mx-auto
">



{

achievements.map((item,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
delay:index*.1
}}

whileHover={{
scale:1.05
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
text-4xl
font-bold
">

{/* {item.number} */}

</h3>



<h4 className="
text-xl
font-semibold
mt-3
">

{item.title}

</h4>



<p className="
text-gray-400
mt-3
">

{item.description}

</p>


</motion.div>


))


}



</div>




</div>


</section>

)

}