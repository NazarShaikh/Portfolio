// import { motion } from "framer-motion";
// import Particles from "@tsparticles/react";
// import { loadSlim } from "@tsparticles/slim";

// export default function Background(){

// return (

// <div className="
// fixed
// inset-0
// -z-10
// overflow-hidden
// bg-[#020617]
// ">


// <motion.div

// animate={{
// x:[0,100,0],
// y:[0,50,0]
// }}

// transition={{
// duration:12,
// repeat:Infinity
// }}

// className="
// absolute
// top-20
// left-20
// w-72
// h-72
// rounded-full
// bg-cyan-500/20
// blur-3xl
// "

// />



// <motion.div

// animate={{
// x:[0,-100,0],
// y:[0,-50,0]
// }}

// transition={{
// duration:15,
// repeat:Infinity
// }}

// className="
// absolute
// bottom-20
// right-20
// w-96
// h-96
// rounded-full
// bg-purple-600/20
// blur-3xl
// "

// />


// </div>


// )

// }




import { motion } from "framer-motion";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useCallback } from "react";


export default function Background(){


const particlesInit = useCallback(async(engine)=>{

await loadSlim(engine);

},[]);



return (

<div className="
fixed
inset-0
-z-10
overflow-hidden
bg-[#020617]
">


{/* Animated Glow */}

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



{/* AI Particle Background */}

<Particles

id="tsparticles"

init={particlesInit}

options={{

fullScreen:{
enable:false
},


particles:{


number:{
value:60
},


color:{
value:"#38bdf8"
},


links:{
enable:true,
distance:150,
color:"#38bdf8",
opacity:0.2,
width:1
},


move:{
enable:true,
speed:0.7
},


size:{
value:{
min:1,
max:3
}

},


opacity:{
value:0.5
}


}


}}

/>



</div>


)

}