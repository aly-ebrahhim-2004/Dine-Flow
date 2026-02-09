import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cashier from "./layout/Cashier";
 
import Mainorder from "./component/Mainorder";
import Prouduct from "./component/Prouduct";
import { h1 } from "framer-motion/client";
import ShowMain from "./component/ShowMain";
 




export default function App() {

	return (


		<div className=" ">
			 
			 
			<BrowserRouter>
			 
				<Routes>
					<Route path="/" element={<Cashier />}>
					<Route index element={ <ShowMain/>
			
					}/> 
						<Route path=":id" element={ <Mainorder></Mainorder> } />

					</Route>
				</Routes>
			</BrowserRouter>


		</div>
	)
}


