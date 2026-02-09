import { useOrder } from "../global"
import { FaPlus } from "react-icons/fa";
import { easeInOut, motion, scale } from "framer-motion"

export default function Cashier({ product, index }) {


   const itemVariants = {
      hidden: { opacity: 0, y: -50 },  
      visible: { opacity: 1, y: 0 }
    }


  const { order, setorder } = useOrder()
  const addorder = () => {
    let copy = [...order]

    

    let isexist = copy.findIndex((el, index) => product.name == copy[index].name

    )

    //  console.log(isexist)
    if (isexist == -1) {
      product.qyt = 1
      copy.push(product)
      console.log("34")

      setorder(copy)
    }
    else {
      product.qyt++
      copy[isexist] = product
      setorder(copy)


    }
  }



  return (
    <motion.div variants={itemVariants}   className="card bg-base-100 w-63 pt-2  shadow-sm">
      <figure>
        <img className="w-56 h-56 rounded-2xl"
          src={product.img}
          alt="Shoes" />
      </figure>
      <div className="card-body flex flex-col gap-1">
        <h2 className="text-[18px] text-specialblack font-specialFont">{product.name}</h2>
        <p className="text-[12px] text-fgf text-nowrap">{product.description}</p>
        <div className=" flex  justify-between items-center h-15">
          <p className="text-main text-[20px] ">${product.price}</p>
          <motion.button onClick={() => {
            addorder()
          }} whileTap={{ scale: .9 }} whileHover={{ backgroundColor: "#e2e8f0", color: "#10b981" }} initial={{ scale: 1 }} transition={{ duration: .3 }} className=" w-10 h-10 bg-main rounded-xl flex text-white  justify-center items-center border-bord        ">
            <FaPlus className=" w-3 h-3  " />



          </motion.button >
        </div>
      </div>
    </motion.div>



  )
}