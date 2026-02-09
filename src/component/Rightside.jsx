import { useEffect, useState } from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { motion } from "framer-motion"
import { Outlet } from "react-router-dom";
 
 

import Sales from "./Sales";
 import { useOrder } from "../global"
 
import Card from "./Card";


export default function Rightside() {
    const [Typeorder, setTypeorder] = useState(1)
    const handelDine = () => {
        setTypeorder(1)
    }
    const handelTake = () => {
        setTypeorder(2)
    }
    const { order, setorder } = useOrder()
    const ord=[...order]
    const deleteOrder=()=>{
       let isSure= confirm("are you sure want delet all order")
      if(isSure)
        setorder([])
    }
    



    return (
        <div className="flex flex-col   w-104.75 h-full ">
            <div className="w-full h-42.75  bg-white border border-bord    flex flex-col justify-center items-center gap-4">
                <div className="w-88.75 h-9 flex   justify-between items-center">
                    <p className="font-specialFont text-specialblack text-[24px]">Current Order</p>
                    <RiDeleteBinLine onClick={deleteOrder} className="w-5 h-5 text-[#FF2056]" />
                </div>

                <div className="w-88.75 h-13.75 bg-[#F8FAFC] rounded-2xl flex justify-center items-center gap-2 ">
                    <motion.div whileTap={{ x: -10, }} transition={{ duration: .5 }} onClick={handelDine} className={`${Typeorder == 1 && "bg-white rounded-2xl text-main"} w-[170.5px] h-11.5 transition text-[14px] text-fgf flex justify-center items-center `}>Dine In</motion.div >
                    <motion.div whileTap={{ x: 10, }} transition={{ duration: .5 }} onClick={handelTake} className={`${Typeorder == 2 && "bg-white rounded-2xl text-main"} w-[170.5px]  h-11.5 text-[14px] transition text-fgf flex justify-center items-center `}>Take Away</motion.div>
                </div>
            </div>
            <div className="w-full h-10 grow bg-white border border-bord overflow-auto p-6">
                {ord.map((el, index) => (
                    <Sales key={index} index={index} orderw={el}></Sales>

                ))

                }
            </div>


          <Card></Card>

        </div>
    )
}



