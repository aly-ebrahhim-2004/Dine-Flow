import { create } from "zustand";
import image1 from "./assets/food/image1.png";
import image2 from "./assets/food/image2.png";
import image3 from "./assets/food/image3.png";
import image4 from "./assets/food/image4.png";
import image5 from "./assets/juice/banana.png";
import image6 from "./assets/juice/mango.png";
import image7 from "./assets/juice/orange.png";
import image8 from "./assets/juice/strawberry.png";
import image9 from "./assets/dessert/image9.png";
import image10 from "./assets/dessert/image10.png";
import image11 from "./assets/dessert/image11.png";
import image12 from "./assets/dessert/image12.png";
import image13 from "./assets/sides/image13.png";
import image14 from "./assets/sides/image14.png";
import image15 from "./assets/sides/mage15.png";






export const useOrder = create((set) => ({
    order: [],
    setorder: (item) => set({ order: item }),
}))
export const useShow = create((set) => ({
    show: true,
    setshow: (item) => set({ show: item }),
}))

export const usetypes = create((set) => ({
    types: [
        { name: "Classic Wagyu Burger", description: "Organic beef, cheddar, truffle mayo", price: 18.50, img: image1, id: 1, category: "food" }
        , { name: "Truffle Margherita", description: "Buffalo mozzarella, fresh basil", price: 22.00, img: image2, id: 2, category: "food" }
        , { name: "Avocado Power Bowl", description: "Quinoa, baby spinach, citrus dressing", price: 14.20, img: image3, id: 3, category: "food" }
        , { name: "Crispy Calamari", description: "Zesty lemon, homemade tartare", price: 12.50, img: image4, id: 4, category: "food" }
        , { name: "Banana", description: "fresh juice", price: 1.90, img: image5, id: 5, category: "drink" }
        , { name: "Mango", description: "fresh juice", price: 2, img: image6, id: 6, category: "drink" }
        , { name: "Orange", description: "fresh juice", price: 1.50, img: image7, id: 7, category: "drink" }
        , { name: "Strawberry", description: "fresh juice", price: 1.60, img: image8, id: 8, category: "drink" }
        , { name: "Brownies with Ice Cream", description: "Zesty lemon, homemade tartare", price: 6, img: image9, id: 9, category: "dessert" }
        , { name: "Chocolate Layer Cake", description: "Zesty lemon, homemade tartare", price: 5, img: image10, id: 10, category: "dessert" }
        , { name: "Peanut Butter Pie", description: "Zesty lemon, homemade tartare", price: 8, img: image11, id: 11, category: "dessert" }
        , { name: "Chocolate Lush/Layered Dessert", description: "Zesty lemon, homemade tartare", price: 6, img: image12, id: 12, category: "dessert" }
        , { name:" creamy pasta dish", description: "his vegetarian creamy pasta dish   ", price: 3, img: image13, id: 13, category: "sides" }
        , { name:" French fries", description: "truffled French fries is   ", price: 2, img: image14, id: 14, category: "sides" }
         , { name:" crispy roasted", description: "crispy roasted new potatoes are a ", price: 2.50, img: image15, id: 15, category: "sides" }





    ],



    settypes: (item) => set(() => ({ types: item })),

}))

