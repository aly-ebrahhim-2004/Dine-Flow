// Component inspired by github.com/zavalit/bayer-dithering-webgl-demo

import PixelBlast from "./PixelBlast";

import { AnimatePresence,  motion,  } from "framer-motion"
 



export default function ShowMain() {


    return (
         
        
            <motion.div  
             initial={{opacity:0}} 
     animate={{opacity:1}} 
      exist={{opacity:0}}
            
            className="bg-white"      style={{ width: '100%', height: '600px', position: 'relative' }}>
                <PixelBlast
                    variant="square"
                    pixelSize={4}
                    color="#10B981"
                    patternScale={2}
                    patternDensity={1}
                    pixelSizeJitter={0}
                    enableRipples
                    rippleSpeed={0.4}
                    rippleThickness={0.12}
                    rippleIntensityScale={1.5}
                    liquid={false}
                    liquidStrength={0.12}
                    liquidRadius={1.2}
                    liquidWobbleSpeed={5}
                    speed={0.5}
                    edgeFade={0.25}
                    transparent
                />
             </ motion.div>
            
         
    )
}



