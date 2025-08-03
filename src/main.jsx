
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './Header.jsx'
import SectionTwo from './sectionTwo.jsx'
import Related from './Related.jsx'
import img from "./1a.png"
import img1 from "./2a.png"
import img2 from "./3a.png"
import img3 from "./4a.png"
import Footer from './Footer.jsx'
createRoot(document.getElementById('root')).render(
  <>
    <Header />
    <App />
    <SectionTwo/>
    <div>
    <h1 className="text-center font-semibold mb-5 text-3xl">Related Products</h1>
    <div className='sm:grid hidden grid-cols-4 ml-4'  >
    
    <Related img1= {img} tit = "New "  button= "Add to Cart" aa="❤" aq="lorem dilek furty sell" dollar = "$2637" />
   
    <Related img1= {img1} tit= "-10" button= "add to cart" aa="🤍" aq= "sell or buy if null" dollar= "$541.7" />
    
    
    <Related img1= {img2} tit= "-70" button= "add to cart" aa="🤍" aq= "Home/Product/Tv Collection" dollar= "$51.7" />
   
    
    <Related img1= {img} tit= "98" button= "add to cart" aa="🤍" aq= "All Categories " dollar= "$890.7" />
    </div>
    <div className='text-center  sm:block hidden text-[7px] space-x-2 mb-20'>
    <i class="fa-solid fa-circle -ml-10 text-red-500"></i>
    <i class="fa-solid fa-circle  text-gray-400"></i>
    <i class="fa-solid fa-circle  text-gray-400"></i>
    <i class="fa-solid fa-circle  text-gray-400"></i>
    </div>
    {/* mobile */}
    <div className='grid grid-cols-2'>
      <div className="bg-gray-200 relative sm:hidden ml-4  w-[80%] h-[27vh] mb-10 ">
         <img className='pt-2' src={img1} alt="" />
         <div className='bg-teal-800 absolute top-2 left-1 pl-1 w-12 text-white h-6 rounded-lg'>
          <p>News</p>
          <div className=' absolute top-1 left-[130px] pl-1 w-8 text-white h-6 rounded-full border-[1.4px] border-gray-600'>
          <p>❤</p>
         </div>
         </div>
         <div className="">
          <button className="px-5  text-gray-400 bg-white py-1 ml-4  rounded-lg"><i class="fa-solid fa-shopping-cart  "></i>Add to Cart</button>
        </div>
         <div className='mt-10 text-[13px] ml-3'><h1>Home/ Collection</h1>
             <h1 className='text-[18px] font-semibold'>$542.00 <span className='text-gray-500 text-[12px]'><del>134.78</del></span></h1>
           </div>
                 
      </div>

      <div className="bg-gray-200 relative sm:hidden ml-4  w-[80%] h-[27vh] mb-10 ">
         <img className='pt-2' src={img2} alt="" />
         <div className='bg-teal-800 absolute top-2 left-1 pl-1 w-12 text-white h-6 rounded-lg'>
          <p>News</p>
          <div className=' absolute top-1 left-[130px] pl-1 w-8 text-white h-6 rounded-full border-[1.4px] border-gray-600'>
          <p>❤</p>
         </div>
         </div>
         <div className="">
          <button className="px-5  text-gray-400 bg-white py-1 ml-4  rounded-lg"><i class="fa-solid fa-shopping-cart  "></i>Add to Cart</button>
        </div>
         <div className='mt-10 text-[13px] ml-3'><h1>Home/ Collection</h1>
             <h1 className='text-[18px] font-semibold'>$542.00 <span className='text-gray-500 text-[12px]'><del>134.78</del></span></h1>
           </div>
      </div>
      </div>

      <div className='text-center mt-20  sm:hidden  text-[7px] space-x-2 mb-20'>
      <i class="fa-solid fa-circle -ml-10 text-red-500"></i>
      <i class="fa-solid fa-circle  text-gray-400"></i>
     <i class="fa-solid fa-circle  text-gray-400"></i>
     <i class="fa-solid fa-circle  text-gray-400"></i>
    </div>
    </div>

    <Footer/>
  </>,
)
