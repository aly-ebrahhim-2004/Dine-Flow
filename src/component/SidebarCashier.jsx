import { useState } from "react";
import logo from "../assets/Background+Shadow.svg";
import icon1 from "../assets/icon1.svg";
import icon2 from "../assets/icon2.svg";
import icon3 from "../assets/icon3.svg";
import icon4 from "../assets/icon4.svg";
import icon5 from "../assets/icon5.svg";
import { NavLink, useNavigate } from "react-router-dom";
export default function SidebarCashier() {
    const nave=useNavigate()
    const [category] = useState([
        { name: "food", path: "food", icon: icon1 },
        { name: "drink", path: "drink", icon: icon2 },
        { name: "dessert", path: "dessert", icon: icon3 },
        { name: "sides", path: "sides", icon: icon4 },
    ]
    )
    const resretall=()=>{
        const timer=setTimeout(() => {
            nave("/")
            
        }, 50);
         

    }
   

    return (
        <div className='w-24 h-full bg-white flex flex-col items-center   overflow-hidden py-6'>

            <div className="w-full h-22   flex  justify-center">
                <img onClick={resretall} src={logo} alt="" />

            </div>
            <div className="grow  h-1 w-24   flex gap-4  items-center px-2 flex-col">
                {
                    category.map((el, index) => (
                        <NavLink     key={index} to={el.path} className={({ isActive }) => (isActive && "bg-main/10 rounded-2xl text-main") + " categoryhover"}>

                            <img src={el.icon} alt="" />
                            <p className="  text-[10px] uppercase">{el.name}</p>
                        </NavLink>
                    ))
                }


            </div>
            <div className="w-full h-12 py-3   flex justify-center">
                <div className="w-6 h-6  ">
                    <img src={icon5} alt="" />
                </div>


            </div>


        </div>

    )
}