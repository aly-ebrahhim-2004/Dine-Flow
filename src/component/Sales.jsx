import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import { useOrder,   } from "../global";
import { AnimatePresence, delay, motion, } from "framer-motion"
import { use, useEffect, useState } from "react";



export default function Sales({ orderw, index }) {
    const { order, setorder } = useOrder()
    const [show, setshow]  = useState(true)

    const increment = () => {
        let copy = [...order]
        copy[index].qyt++
        setorder(copy)




    }
    const decrement = () => {
        let copy = [...order]

        if (orderw.qyt > 1) {

            copy[index].qyt--
            setorder(copy)
        }

        else if (orderw.qyt == 1) {

            let isSure = confirm(`are sure you want delet:${orderw.name}`)
            if (isSure)
                
            {
                 setshow(false)

                const timer = setTimeout(() => {
                    setshow(true)
                    copy.splice(index, 1)
                    setorder(copy)
                }, 250)

            }
        }
    }



    return (

        <AnimatePresence mode="wait" >
            {show && (

                <motion.div key={orderw.name} initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ y: -100, opacity: 0 }} transition={{ duration: .4 }} className={`   w-92.75 h-16 flex items-center `}>
                    <div className="w-15.5 h-15.5 bg-bord rounded-2xl" > <img className="rounded-[10px]" src={orderw.img} alt="" /></div>
                    <div className="h-15.5 grow flex flex-col justify-center pl-4  ">
                        <p className="pb-0.5 text-[14px] text-specialblack">{orderw.name}</p>
                        <p className="text-[12px] text-main">${orderw.price}</p>


                    </div>
                    <div className="w-26.5 h-10.5 rounded-xl bg-bord flex items-center justify-between  px-3.5">

                        <FaMinus onClick={decrement} className="text-fgf w-3 h-3" />
                        <p className=" text-specialblack text-[12px]">{orderw.qyt}</p>

                        <FaPlus onClick={increment} className="text-main w-3 h-3" />



                    </div>
                </motion.div>
            )}

        </AnimatePresence>


    )
}



