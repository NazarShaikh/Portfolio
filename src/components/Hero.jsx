import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";


export default function Hero(){


return (

<section
id="home"
className="
min-h-screen
flex
items-center
justify-center
pt-24
relative
overflow-hidden
"
>


<div className="
max-w-7xl
mx-auto
px-6
grid
md:grid-cols-2
gap-12
items-center
">



{/* ================= LEFT SIDE ================= */}


<motion.div

initial={{
opacity:0,
x:-80
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:0.8
}}

>


<p className="
text-cyan-400
text-xl
mb-4
">

👋 Hello, I'm

</p>




<h1 className="
text-5xl
md:text-7xl
font-bold
leading-tight
">


<span className="
bg-gradient-to-r
from-cyan-400
via-blue-500
to-purple-500
bg-clip-text
text-transparent
">

Nazar Shaikh

</span>


</h1>





<h2 className="
text-2xl
md:text-3xl
font-semibold
mt-5
text-gray-200
">


<TypeAnimation

sequence={[

"AI/ML Developer",
2000,

"Machine Learning Enthusiast",
2000,

"Full Stack Developer",
2000,

"MERN Stack Developer",
2000

]}

wrapper="span"

speed={50}

repeat={Infinity}

/>


</h2>





<p className="
mt-6
text-gray-400
leading-8
max-w-xl
">

I am an MCA (AI/ML) student and Full Stack Developer
passionate about building AI-powered applications
using Machine Learning, Deep Learning, and modern
web technologies.

</p>





{/* Buttons */}


<div className="
flex
gap-5
mt-8
">


<motion.a

whileHover={{
scale:1.05
}}

href="#projects"

className="
px-6
py-3
rounded-xl
bg-cyan-500
text-black
font-semibold
shadow-lg
shadow-cyan-500/30
"

>

View Projects

</motion.a>





<motion.a

whileHover={{
scale:1.05
}}

href="/Nazar_Shaikh_Resume.pdf"

download

className="
px-6
py-3
rounded-xl
border
border-white/20
flex
items-center
gap-2
hover:border-cyan-400
transition
"

>

<Download size={18}/>

Resume

</motion.a>


</div>





{/* Social Icons */}


<div className="
flex
gap-6
mt-8
">


<FaGithub

size={30}
hredf="https://github.com/NazarShaikh"
className="
cursor-pointer
hover:text-cyan-400
transition
"

/>



<FaLinkedin

size={30}

href="https://www.linkedin.com/in/nazar-shaikh-197003293/"
className="
cursor-pointer
hover:text-cyan-400
transition
"

/>


</div>



</motion.div>







{/* ================= RIGHT SIDE ================= */}



<motion.div


initial={{
opacity:0,
scale:0.8
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:1
}}

className="
relative
flex
justify-center
items-center
"


>



{/* AI Glass Card */}


<div className="
w-72
h-72
md:w-96
md:h-96
rounded-3xl
bg-white/5
backdrop-blur-xl
border
border-white/10
shadow-2xl
flex
items-center
justify-center
relative
overflow-hidden
">


<div className="
absolute
inset-0
bg-gradient-to-r
from-cyan-500/20
to-purple-600/20
blur-3xl
">


</div>



<div className="
relative
text-center
">


<div className="
text-8xl
mb-5
">

🤖

</div>


<h3 className="
text-2xl
font-bold
text-cyan-400
">

AI/ML Developer

</h3>


<p className="
text-gray-400
mt-2
">

Building Intelligent Applications

</p>


</div>


</div>







{/* Floating Python Card */}



{/* Floating Technology Cards */}


<motion.div

animate={{
y:[0,-15,0]
}}

transition={{
duration:3,
repeat:Infinity
}}

className="
absolute
top-5
right-5
px-5
py-3
rounded-xl
bg-white/10
backdrop-blur-md
border
border-white/20
text-sm
"

>

🐍 Python

</motion.div>



{/* Floating Technology Cards */}


<motion.div

animate={{
y:[0,-15,0]
}}

transition={{
duration:3,
repeat:Infinity
}}

className="
absolute
top-5
right-5
px-5
py-3
rounded-xl
bg-white/10
backdrop-blur-md
border
border-white/20
text-sm
"

>

🐍 Python

</motion.div>





<motion.div

animate={{
y:[0,15,0]
}}

transition={{
duration:4,
repeat:Infinity
}}

className="
absolute
left-0
top-1/2
px-5
py-3
rounded-xl
bg-white/10
backdrop-blur-md
border
border-white/20
text-sm
"

>

🧠 Machine Learning

</motion.div>





<motion.div

animate={{
y:[0,-12,0]
}}

transition={{
duration:3.5,
repeat:Infinity
}}

className="
absolute
right-0
top-1/2
px-5
py-3
rounded-xl
bg-white/10
backdrop-blur-md
border
border-white/20
text-sm
"

>

⚛️ React.js

</motion.div>





<motion.div

animate={{
y:[0,15,0]
}}

transition={{
duration:4,
repeat:Infinity
}}

className="
absolute
bottom-8
left-10
px-5
py-3
rounded-xl
bg-white/10
backdrop-blur-md
border
border-white/20
text-sm
"

>

🟢 Node.js

</motion.div>





<motion.div

animate={{
y:[0,-15,0]
}}

transition={{
duration:3.8,
repeat:Infinity
}}

className="
absolute
bottom-8
right-10
px-5
py-3
rounded-xl
bg-white/10
backdrop-blur-md
border
border-white/20
text-sm
"

>

🐙 Git & GitHub

</motion.div>





{/* Floating React Card */}







</motion.div>


</div>






{/* Scroll Indicator */}


<motion.div

animate={{
y:[0,15,0]
}}

transition={{
duration:1.5,
repeat:Infinity
}}

className="
absolute
bottom-8
left-1/2
text-gray-400
"

>

↓ Scroll

</motion.div>



</section>


)

}