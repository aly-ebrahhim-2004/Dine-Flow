import { useState } from "react";
import iconreserch from "../assets/iconreserch.svg";
import { TbPointFilled } from "react-icons/tb";
export default function NavBar() {
    const [member, setmember] = useState({
        tableNum: 12, nameMember: "Ahmed Ebrahim",

    })
    return (
        <div className="w-full h-20 bg-white px-10 flex gap-6 items-center">
            <div className="w-30 h-full    flex-col flex items-center justify-center gap-2  ">
                <h1 className="text-2xl font-bold tracking-wide">
                    <span className="text-gray-800">Dine</span>
                    <span className="text-green-600 ">Flow</span>
                </h1>
                <p className="text-xs text-nowrap text-gray-400 -mt-1">
                    Restaurant POS System
                </p>
            </div>
            <div className="  h-10 grow  ">
                <div className="inputBox">
                    <img src={iconreserch} alt="" />
                    <input type="search" className="inputSearch" placeholder="Search dishes, drinks, extras..." />
                </div>
            </div>
            <div className=" h-10 w-78.5 flex justify-between items-center ">
                <div className="w-27.75 h-8 rounded-2xl bg-main/10 text-main flex justify-center items-center">
                    <TbPointFilled />
                    TABLE {member.tableNum}
                </div>
                <div className="w-px h-6 bg-bord"></div>

                <div className="w-38.75 h-10 flex justify-center items-center  ">
                    <div className="h-full grow flex flex-col justify-center items-center   text-[14px] text-[#0F172B]">
                        {member.nameMember}
                        <p className="text-[10px] text-fgf uppercase">Cashier Station</p>
                    </div>
                    <div className="w-10 h-10 rounded-[20px] border border-bord"></div>
                </div>
            </div>

        </div>
    )
}

