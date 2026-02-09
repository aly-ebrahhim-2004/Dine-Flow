import { FaArrowRight } from "react-icons/fa";
import {useOrder} from "../global";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion"
 

export default function Card() {
     const { order, setorder } = useOrder();
     const [total,settotal]=useState(0)
     const [overservice,setoverservice]=useState(0)
     
     
      useEffect(()=>{
        let sum =0
         

        order.forEach((el)=> {
              
              sum=sum+ el.price * +el.qyt
              
               
              
        
               
            
        });
         settotal(sum)
         let x= Math.floor(sum *.05 *1000)/1000   
          
         
         setoverservice(x )
       

       
           
            
         

      },[order])
        

       
    

    return (
        <div className="w-full h-64.5 flex flex-col p-8 gap-6 items-center bg-white border border-bord">
            <div className="w-88.75 h-27.25 flex flex-col   gap-2 p-2  ">
                <div className="w-full h-12 flex flex-col gap-2  ">
                    <div className="w-full flex h-4   justify-between ">
                        <p className="text-[12px] text-fgf uppercase"> Subtotal</p>
                        <p className="text-[12px] text-specialblack uppercase">${total }</p>
                    </div>
                    <div className="w-full flex h-6   justify-between">
                        <p className="text-[12px] text-fgf uppercase"> Service Tax (5%)</p>
                        <p className="text-[12px] text-specialblack uppercase">${ overservice}</p>
                    </div>
                </div>
                <div className="w-full flex   items-center grow  justify-between overflow-hidden  ">
                    <p className="text-[20px] text-specialblack  "> Total Due</p>
                    <AnimatePresence mode="wait"> 
                    <motion.p key={total + total*.05} initial={{ y:20,opacity:0}} exit={{y:-20,opacity:0}}  whileInView={{x:0 ,y:0,opacity:1}}   transition={{duration:.5}}   className="text-[30px] text-main uppercase text-nowrap">$ {Math.floor((total +overservice) *100 )/100   }  </motion.p>
                    </AnimatePresence>
                </div>


            </div>
            <button className=" buttonspecial">
                <p>Proceed to Checkout</p>
                <FaArrowRight />



            </button>

        </div>
    )
}