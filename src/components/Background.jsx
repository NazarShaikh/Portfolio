import { motion } from "framer-motion";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function Background(){

return (

<div className="
fixed
inset-0
-z-10
overflow-hidden
bg-[#020617]
">


<motion.div

animate={{
x:[0,100,0],
y:[0,50,0]
}}

transition={{
duration:12,
repeat:Infinity
}}

className="
absolute
top-20
left-20
w-72
h-72
rounded-full
bg-cyan-500/20
blur-3xl
"

/>



<motion.div

animate={{
x:[0,-100,0],
y:[0,-50,0]
}}

transition={{
duration:15,
repeat:Infinity
}}

className="
absolute
bottom-20
right-20
w-96
h-96
rounded-full
bg-purple-600/20
blur-3xl
"

/>


</div>


)

}