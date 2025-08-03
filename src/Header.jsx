// import { useState } from "react"

// function Header(){
//     return <div className="">
//         {/* desktop head.1 */}
//      <div className="sm:flex  justify-between px-10 pt-2 hidden  text-white h-10 bg-slate-700 ">
//         <h2 className="text-[13px]">Welcome to needus & get the best product</h2>
//         <div className="flex gap-2">
//             <p>Eng <i class="fa-solid fa-chevron-down"></i></p>
//             <hr className="border-[1.1px] mt-2 border-white h-3"/>
//             <p>USD <i class="fa-solid fa-chevron-down"></i></p>
//         </div>
//      </div>

//      {/* head 2 */}
     
//         <div className="sm:flex hidden h-20 px-10 pt-5 justify-between">
//         <h1 className="text-3xl font-semibold">Need Us <span className="text-red-900 text-[8px]"><i class="fa-solid fa-circle"></i></span></h1>
//         <div className="">
//             <input className="w-72 border-[1.2px] px-5 h-10" type="text" placeholder="Search Products" /> 
//             <input className="w-40 h-10 ml-0 px-5 border-[1.1px] relative border-gray-300" type="text" placeholder="All Categerios" /> <i class="fa-solid fa-magnifying-glass bg-slate-700 w-10 h-10 pt-1 absolute top-[61px] -ml-7 text-white  text-2xl"></i>
//         </div>
//         <div className="flex space-x-5 mt-3 relative text-gray-400">
//             <p>Login</p>
//             <p>Sign Up</p>
//             <i class="fa-regular fa-heart pt-1 pl-2"></i>
//             <i class="fa-solid fa-shopping-cart relative pt-1"></i>
//             <p className="bg-red-600 text-white w-5 pl-1 h-6 absolute -top-5 rounded-full left-40 ">6</p>
//         </div>
//         </div>
     

//      {/* Head 3 */}
//      <div className="sm:flex hidden bg-slate-800 h-12 text-white px-10 justify-between">
//        <div className="flex bg-red-500 w-52 pt-3 gap-3 pl-3">
//         <i class="fa-solid fa-bars pt-1"></i>
//         <h1 className="font-semibold pl-2">All Categories </h1>
//         <i class="fa-solid fa-chevron-down pt-1"></i>
//        </div>
//        {/* ul */}
//        <div>
//         <ul className="flex ml-6 gap-10 pt-4 text-[12px]">
//             <li>Home <i class="fa-solid fa-chevron-down"></i></li>
//             <li>About <i class="fa-solid fa-chevron-down"></i></li>
//             <li className="text-red-500">Product <i class="fa-solid fa-chevron-down"></i></li>
//             <li>Pages <i class="fa-solid fa-chevron-down"></i></li>
//             <li>Contact <i class="fa-solid fa-chevron-down"></i></li>
//         </ul>
//         <div>
//             {/* <hr className="border-red-500 border-3 border-" /> */}
//         </div>
//        </div>
       
//         <div className="flex gap-10">
//             <i class="fa-solid fa-headphones text-red-600 text-2xl pt-2"></i>
//             <div>
//             <p className="text-[10px] pt-1">Contact Us 32/7</p>
//             <h3 className="text-[14px] font-semibold">252 76288991</h3>
//             </div>
//         </div>
//      </div>
     
//      {/* sectionOne */}
//      <div className="hidden sm:flex">
//      <div className="bg-gray-100 relative w-full h-40 text-center pt-10">
//        <h1 className="font-bold text-3xl">Tv Collection</h1>
//        <p className="text-[12px] text-gray-400">Home/Product/Tv Collection</p>
//      </div>
//      <div className="bg-slate-800 top-[310px] left-[82%] shadow-lg absolute shadow-slate-400 ml-10 w-20 h-20">
//         <i class="fa-solid ml-7 text-white fa-shopping-cart  pt-4"></i>
//         <div className="w-14 ml-3 h-6 bg-white rounded-lg">
//             <p className="text-red-400">$52452</p>
//         </div>
//         <p className="bg-red-600 text-white w-5 absolute -top-[87px] left-8 pl-1 mt-20 h-6 rounded-full  ">6</p>
//      </div>
//      </div>

//      {/* Mobile */}
      
//       <div className="sm:hidden mt-3 flex h-16 ">
//          <h1 className="text-3xl pt-2 pl-2 font-semibold">Need Us <span className="text-red-900 text-[8px]"><i class="fa-solid fa-circle"></i></span></h1>
//           <i class="fa-solid fa-magnifying-glass ml-20 mt-6 text-black  text-[18px]"></i> 
//           <i class="fa-solid fa-circle-user mt-4 text-black ml-2 text-2xl"></i>
//         <i class="fa-regular fa-heart pt-1 pl-2 mt-3 text-2xl text-black ml-2"></i>
//         <i class="fa-solid ml-5 text-black fa-shopping-cart  pt-6 relative"></i>
//         <p className="bg-red-600 text-white w-5 absolute -top-[70px] left-[340px] pl-1 mt-20 h-6 rounded-full  ">6</p>
//         <i class="fa-solid fa-bars mt-3 h-10 pt-1 w-10  bg-red-500 text-white ml-4 text-2xl"></i>
//       </div>
       
//         <div className=" bg-slate-600  hidden h52 ">
//         <ul className="  text-center space-y-2   gap-10 pt-4 text-[18px]">
//             <li>Home <i class="fa-solid fa-chevron-down"></i></li>
//             <li>About <i class="fa-solid fa-chevron-down"></i></li>
//             <li className="text-red-500">Product <i class="fa-solid fa-chevron-down"></i></li>
//             <li>Pages <i class="fa-solid fa-chevron-down"></i></li>
//             <li>Contact <i class="fa-solid fa-chevron-down"></i></li>
//         </ul>
//         </div>
       
//       {/* sectionone */}
//       <div className="bg-gray-200   h-28 text-center space-y-2 sm:hidden">
//         <h1 className="font-bold text-3xl">Tv Collection</h1>
//         <p className="text-[15px] text-gray-400">Home/Product/Tv Collection</p>
//       </div>

//     </div>
// }

// export default Header


import { useState } from "react"

function Header(){
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return <div className="">
        {/* desktop head.1 */}
     <div className="sm:flex  justify-between px-10 pt-2 hidden  text-white h-10 bg-slate-700 ">
        <h2 className="text-[13px]">Welcome to needus & get the best product</h2>
        <div className="flex gap-2">
            <p>Eng <i class="fa-solid fa-chevron-down"></i></p>
            <hr className="border-[1.1px] mt-2 border-white h-3"/>
            <p>USD <i class="fa-solid fa-chevron-down"></i></p>
        </div>
     </div>

     {/* head 2 */}
     
        <div className="sm:flex hidden h-20 px-10 pt-5 justify-between">
        <h1 className="text-3xl font-semibold">Need Us <span className="text-red-900 text-[8px]"><i class="fa-solid fa-circle"></i></span></h1>
        <div className="">
            <input className="w-72 border-[1.2px] px-5 h-10" type="text" placeholder="Search Products" /> 
            <input className="w-40 h-10 ml-0 px-5 border-[1.1px] relative border-gray-300" type="text" placeholder="All Categerios" /> <i class="fa-solid fa-magnifying-glass bg-slate-700 w-10 h-10 pt-1 absolute top-[61px] -ml-7 text-white  text-2xl"></i>
        </div>
        <div className="flex space-x-5 mt-3 relative text-gray-400">
            <p>Login</p>
            <p>Sign Up</p>
            <i class="fa-regular fa-heart pt-1 pl-2"></i>
            <i class="fa-solid fa-shopping-cart relative pt-1"></i>
            <p className="bg-red-600 text-white w-5 pl-1 h-6 absolute -top-5 rounded-full left-40 ">6</p>
        </div>
        </div>
     

     {/* Head 3 */}
     <div className="sm:flex hidden bg-slate-800 h-12 text-white px-10 justify-between">
       <div className="flex bg-red-500 w-52 pt-3 gap-3 pl-3">
        <i class="fa-solid fa-bars pt-1"></i>
        <h1 className="font-semibold pl-2">All Categories </h1>
        <i class="fa-solid fa-chevron-down pt-1"></i>
       </div>
       {/* ul */}
       <div>
        <ul className="flex ml-6 gap-10 pt-4 text-[12px]">
            <li>Home <i class="fa-solid fa-chevron-down"></i></li>
            <li>About <i class="fa-solid fa-chevron-down"></i></li>
            <li className="text-red-500">Product <i class="fa-solid fa-chevron-down"></i></li>
            <li>Pages <i class="fa-solid fa-chevron-down"></i></li>
            <li>Contact <i class="fa-solid fa-chevron-down"></i></li>
        </ul>
        <div>
            {/* <hr className="border-red-500 border-3 border-" /> */}
        </div>
       </div>
       
        <div className="flex gap-10">
            <i class="fa-solid fa-headphones text-red-600 text-2xl pt-2"></i>
            <div>
            <p className="text-[10px] pt-1">Contact Us 32/7</p>
            <h3 className="text-[14px] font-semibold">252 76288991</h3>
            </div>
        </div>
     </div>
     
     {/* sectionOne */}
     <div className="hidden sm:flex">
     <div className="bg-gray-100 relative w-full h-40 text-center pt-10">
       <h1 className="font-bold text-3xl">Tv Collection</h1>
       <p className="text-[12px] text-gray-400">Home/Product/Tv Collection</p>
     </div>
     <div className="bg-slate-800 top-[310px] left-[82%] shadow-lg absolute shadow-slate-400 ml-10 w-20 h-20">
        <i class="fa-solid ml-7 text-white fa-shopping-cart  pt-4"></i>
        <div className="w-14 ml-3 h-6 bg-white rounded-lg">
            <p className="text-red-400">$52452</p>
        </div>
        <p className="bg-red-600 text-white w-5 absolute -top-[87px] left-8 pl-1 mt-20 h-6 rounded-full  ">6</p>
     </div>
     </div>

     {/* Mobile */}
      
      <div className="sm:hidden mt-3 flex h-16 ">
         <h1 className="text-3xl pt-2 pl-2 font-semibold">Need Us <span className="text-red-900 text-[8px]"><i class="fa-solid fa-circle"></i></span></h1>
          <i class="fa-solid fa-magnifying-glass ml-20 mt-6 text-black  text-[18px]"></i> 
          <i class="fa-solid fa-circle-user mt-4 text-black ml-2 text-2xl"></i>
        <i class="fa-regular fa-heart pt-1 pl-2 mt-3 text-2xl text-black ml-2"></i>
        <i class="fa-solid ml-5 text-black fa-shopping-cart  pt-6 relative"></i>
        <p className="bg-red-600 text-white w-5 absolute -top-[70px] left-[340px] pl-1 mt-20 h-6 rounded-full  ">6</p>
        <i onClick={() => setIsMenuOpen(!isMenuOpen)} class="fa-solid fa-bars mt-3 h-10 pt-1 w-10  bg-red-500 text-white ml-4 text-2xl"></i>
      </div>

      {isMenuOpen && (
        <div className="bg-slate-600 sm:hidden h-52 transition-all duration-300">
          <ul className="text-center space-y-2 gap-10 pt-4 text-[18px]">
              <li>Home <i class="fa-solid fa-chevron-down"></i></li>
              <li>About <i class="fa-solid fa-chevron-down"></i></li>
              <li className="text-red-500">Product <i class="fa-solid fa-chevron-down"></i></li>
              <li>Pages <i class="fa-solid fa-chevron-down"></i></li>
              <li>Contact <i class="fa-solid fa-chevron-down"></i></li>
          </ul>
        </div>
      )}

      {/* sectionone */}
      <div className="bg-gray-200 h-28 text-center space-y-2 sm:hidden">
        <h1 className="font-bold text-3xl">Tv Collection</h1>
        <p className="text-[15px] text-gray-400">Home/Product/Tv Collection</p>
      </div>

    </div>
}

export default Header
