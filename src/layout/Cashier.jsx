import { Outlet, useParams } from "react-router-dom";
import SidebarCashier from "../component/SidebarCashier";
import NavBar from "../component/NavBar";
import Rightside from "../component/Rightside";
import { useOrder } from "../global";
import { AnimatePresence, motion } from "framer-motion"

import { useLocation } from "react-router-dom"
import { useEffect, useState } from "react";





export default function Cashier() {
    const id = useParams()







    const layoutVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: .5
                // يخلي الأبناء يدخلوا ورا بعض بفارق 0.1 ثانية
            }
        },
        exit: {
            opacity: 0,
            transition: { ease: "easeInOut", duration: 0.3 }
        }
    };


    const location = useLocation();





    return (
        <div className='overflow-hidden w-full h-dvh  bg-white flex'>

            <SidebarCashier />

            {/* ضفنا overflow-hidden هنا عشان نمنع الشاشة كلها تسكرول */}
            <div className="h-full flex-1 bg-white flex flex-col overflow-hidden">
                <NavBar />

                {/* السحر هنا: flex-1 بتخليه ياخد الباقي، و min-h-0 بتجبره يحترم حدود الأب */}

                <AnimatePresence  mode="wait">
                    <motion.div
                        key={id.id} // السطر ده هو اللي بيخلي الأنميشن يشتغل مع كل تغيير صفحة
                        variants={layoutVariants}
                        initial={{ y: -400, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{x:-400 ,opacity:0,filter:"blur(30px)",  transition: { duration: 0.3,   } }}
                        transition={{duration:.4,  }}
                         


                        className="flex-1 border-t border-bord  min-h-0 overflow-y-auto bg-white flex flex-col">


                        <Outlet ></Outlet>


                    </motion.div>
                </AnimatePresence>

            </div>

            <Rightside />
        </div>
    )
}


