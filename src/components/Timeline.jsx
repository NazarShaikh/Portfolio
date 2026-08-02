import { motion } from "framer-motion";
import { GraduationCap, Code2, Brain, Cpu, Rocket } from "lucide-react";


export default function Timeline(){

const journey = [

{
title:"BCA Graduate",
description:
"Completed Bachelor of Computer Applications with a strong foundation in programming, databases, and software development."
},


{
title:"Full Stack Development",
description:
"Built web applications using React.js, Node.js, Express.js, MongoDB, and modern development practices."
},


{
title:"MCA (AI/ML) Student",
description:
"Currently pursuing MCA with specialization in Artificial Intelligence and Machine Learning, focusing on intelligent systems and AI technologies."
},


{
title:"Python + Machine Learning",
description:
"Developing machine learning models using Python, Pandas, NumPy, Scikit-learn, and exploring predictive analytics."
},


{
title:"Deep Learning & AI Applications",
description:
"Building AI-powered applications using Deep Learning, Computer Vision, and modern AI approaches."
}

];
return(

<section
id="timeline"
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
mb-20
"

>

My AI Journey

</motion.h2>





<div className="
relative
"
>


{/* Vertical Line */}


<div className="
absolute
left-1/2
transform
-translate-x-1/2
h-full
w-[2px]
bg-gradient-to-b
from-cyan-400
to-purple-500
hidden
md:block
">

</div>






{

journey.map((item,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
x:index%2===0?-80:80
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:.7
}}

className={`
relative
flex
items-center
mb-16
${index%2===0?"md:justify-start":"md:justify-end"}
`}

>




<div className="
md:w-[45%]
w-full
p-6
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
hover:border-cyan-400
transition
">


<div className="
flex
items-center
gap-4
mb-4
">


<div className="
p-3
rounded-xl
bg-cyan-400/10
text-cyan-400
">

{item.icon}

</div>



<div>

<h3 className="
text-xl
font-bold
">

{item.title}

</h3>


<p className="
text-cyan-400
">

{item.year}

</p>


</div>


</div>



<p className="
text-gray-400
leading-7
">

{item.description}

</p>



</div>





</motion.div>


))


}



</div>



</div>


</section>


)

}