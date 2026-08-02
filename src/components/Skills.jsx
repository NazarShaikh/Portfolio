import { motion } from "framer-motion";


export default function Skills(){


const categories=[


{
title:"Programming",
skills:[
{name:"Python",level:90},
{name:"Java",level:75},
{name:"C",level:80}
]
},



{
title:"Frontend",
skills:[
{name:"React.js",level:90},
{name:"Tailwind CSS",level:85},
{name:"HTML/CSS",level:90}
]
},



{
title:"Backend",
skills:[
{name:"Node.js",level:85},
{name:"Express.js",level:85},
{name:"MongoDB",level:85}
]
},



{
title:"AI / Machine Learning",
skills:[
{name:"Machine Learning",level:60},
{name:"TensorFlow",level:50},
{name:"Deep Learning",level:55}
]
},



{
title:"Tools",
skills:[
{name:"Git & GitHub",level:85},
{name:"Postman",level:70},
{name:"VS Code",level:95}
]
}


];




return(


<section
id="skills"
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

transition={{
duration:.6
}}

className="
text-5xl
font-bold
text-center
mb-16
"

>

Skills

</motion.h2>





<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
">



{

categories.map((category,index)=>(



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
scale:1.03
}}

className="
p-7
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
hover:border-cyan-400
transition
"

>



<h3 className="
text-2xl
font-bold
text-cyan-400
mb-6
">

{category.title}

</h3>





{

category.skills.map((skill,i)=>(



<div
key={i}
className="
mb-5
"
>


<div className="
flex
justify-between
mb-2
text-gray-300
">

<span>

{skill.name}

</span>


<span>

{skill.level}%

</span>


</div>





<div className="
w-full
h-2
bg-gray-700
rounded-full
overflow-hidden
">


<motion.div

initial={{
width:0
}}

whileInView={{
width:`${skill.level}%`
}}

transition={{
duration:1
}}

className="
h-full
bg-gradient-to-r
from-cyan-400
to-purple-500
rounded-full
"

>


</motion.div>


</div>



</div>


))

}


</motion.div>


))

}


</div>



</div>


</section>


)

}