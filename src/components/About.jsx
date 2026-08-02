import { motion } from "framer-motion";
import { Code2, Brain, Rocket, Database } from "lucide-react";


export default function About(){


const stats = [

{
icon:<Code2 size={30}/>,
number:"4+",
title:"Projects Built"
},

{
icon:<Brain size={30}/>,
number:"1+",
title:"AI Projects"
},

{
icon:<Database size={30}/>,
number:"10+",
title:"Technologies"
},

{
icon:<Rocket size={30}/>,
number:"100%",
title:"Learning Mindset"
}

];



return (

<section
id="about"
className="
py-24
relative
"
>


<div className="
max-w-7xl
mx-auto
px-6
">


{/* Heading */}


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

About Me

</motion.h2>






<div className="
grid
md:grid-cols-2
gap-12
items-center
">





{/* LEFT */}



<motion.div

initial={{
opacity:0,
x:-80
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:.8
}}

>


<div className="
p-8
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
">


<h3 className="
text-3xl
font-bold
text-cyan-400
mb-5
">

AI Engineer | Full Stack Developer

</h3>




<p className="
text-gray-300
leading-8
">

I'm Nazar Shaikh, an aspiring AI Engineer
and Full Stack Developer passionate about
building intelligent software solutions.

</p>



<p className="
text-gray-300
leading-8
mt-5
">

My journey started with web development
where I explored React, Node.js and MongoDB.
Later I moved towards Machine Learning,
Deep Learning and AI applications.

</p>




<p className="
text-gray-300
leading-8
mt-5
">

My goal is to create AI-powered systems
that combine intelligent algorithms with
beautiful user experiences.

</p>


</div>


</motion.div>







{/* RIGHT */}

<motion.div

initial={{
opacity:0,
x:80
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:.8
}}

className="
grid
grid-cols-2
gap-5
"


>


{

stats.map((item,index)=>(


<motion.div

key={index}

whileHover={{
scale:1.05
}}

className="
p-6
rounded-2xl
bg-white/5
backdrop-blur-xl
border
border-white/10
text-center
hover:border-cyan-400
transition
"


>


<div className="
flex
justify-center
text-cyan-400
mb-4
">

{item.icon}

</div>



<h4 className="
text-3xl
font-bold
">

{item.number}

</h4>



<p className="
text-gray-400
mt-2
">

{item.title}

</p>



</motion.div>


))

}



</motion.div>



</div>





{/* Journey */}


<motion.div

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:.8
}}

className="
mt-20
p-10
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
"


>


<h3 className="
text-3xl
font-bold
text-center
mb-10
text-purple-400
">

My AI Journey

</h3>



<div className="
flex
flex-col
items-center
gap-5
text-gray-300
text-lg
">


<span>
🎓 BCA Graduate
</span>


<span>
↓
</span>


<span>
💻 Full Stack Development
</span>


<span>
↓
</span>


<span>
🤖 MCA in AI & ML
</span>
<span>
↓
</span>
<span>
🐍 Python + Machine Learning
</span>


<span>
↓
</span>


<span>
🧠 Deep Learning & AI Applications
</span>


</div>



</motion.div>



</div>


</section>


)

}