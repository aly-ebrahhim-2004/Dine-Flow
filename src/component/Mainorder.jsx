import { useMemo } from "react"; 
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Prouduct from "./Prouduct";
import { usetypes } from "../global";

export default function Mainorder() {
    const { types } = usetypes(); 
    const { id: categoryId } = useParams(); 

    // 1. الفلترة بـ useMemo هي اللي بتمنع البطء (بتخلي الحساب لحظي)
    const final = useMemo(() => {
        if (!types) return [];
        return types.filter((el) => el.category == categoryId);
    }, [types, categoryId]);

    // 2. نفس الـ Variants بتاعتك بالظبط بدون تغيير في الوقت
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.4, 
                duration: 0.3// التتابع اللي انت عاوزه زي ما هو
            }
        },
        exit: { opacity: 0 } 
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col gap-8 flex-1 overflow-auto p-10 bg-white"
        >
            <div className="w-full h-9 flex justify-between">
                <p className="text-[30px] text-specialblack font-specialFont">Main Course</p>
            </div>

            {/* 3. الـ AnimatePresence مع الـ key هما اللي بيخلوا الأنيميشن يشتغل "نضيف" كل مرة */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={categoryId} // ده السر: بيمسح القديم ويشغل أنيميشن الأبناء من جديد فوراً
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="w-full gap-2 flex justify-between flex-wrap"
                >
                    {final.map((el, index) => (
                        <Prouduct 
                            product={el} 
                            key={el.id || index} // الـ key الفريد بيسرع الرندرة جداً
                        />
                    ))}
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
}