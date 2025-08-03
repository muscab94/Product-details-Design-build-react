// import img1 from "./1a.png"
// function Related(probs){
//     return <div>
//       {/* <h1 className="text-center font-semibold text-3xl">Related Products</h1> */}
//       <div className="bg-gray-200 relative w-[85%] h-[63vh] mb-10 ">
//         <div c>
//         <img className="w-[65%] ml-11 pt-28" src={probs.img1} alt="" />
//         </div>
//         <div  className=" {probs.ll}  bg-teal-700  pl-3 text-white w-14 top-2 left-1 rounded-full absolute">
//           <p className="">{probs.tit}</p>
//         </div>
//         <div className="pl-2 text-white h-9  w-10 border-gray-400 top-2 left-[240px] rounded-full border-[1.2px] absolute">
//           <p className="pt-1 -pl-1">{probs.aa}</p>
//         </div>
//         <div className="">
//           <button className="px-10 mt-5 text-gray-400 bg-white py-2 ml-16  rounded-lg"><i class="fa-solid fa-shopping-cart -ml-4 "></i>{probs.button}</button>
//         </div>
//       </div>
//       <div className="ml-20 mb-10">
//       <p className="text-[13px] font-semibold pl-2 pb-2">{probs.aq}</p>
//       <h1 className="2xl pl-3 font-semibold">{probs.dollar} <span className="text-gray-400 text-[12px]"><del>$1000.288</del></span></h1>
        
//        </div>
//     </div>
// }

// export default Related




import img1 from "./1a.png"
function Related(probs){
    return <div className="hover:scale-105 outline-none transition-all duration-500 ease-in-out cursor-pointer">
      {/* <h1 className="text-center font-semibold text-3xl">Related Products</h1> */}
      <div className="bg-gray-200 relative w-[85%] h-[63vh] mb-10 shadow-lg rounded-xl hover:shadow-2xl transition-shadow duration-500">
        <div>
        <img className="w-[65%] ml-11 pt-28 hover:scale-110 transition-transform duration-700" src={probs.img1} alt="" />
        </div>
        <div className="{probs.ll} bg-teal-700 pl-3 text-white w-14 top-2 left-1 rounded-full absolute animate-bounce">
          <p className="">{probs.tit}</p>
        </div>
        <div className="pl-2 text-white h-9 w-10 border-gray-400 top-2 left-[240px] rounded-full border-[1.2px] absolute">
          <p className="pt-1 -pl-1">{probs.aa}</p>
        </div>
        <div>
          <button className="px-10 mt-5 text-gray-400 bg-white py-2 ml-16 rounded-lg hover:bg-gray-100 transition-colors duration-500">
            <i class="fa-solid fa-shopping-cart -ml-4"></i>{probs.button}
          </button>
        </div>
      </div>
      <div className="ml-20 mb-10">
        <p className="text-[13px] font-semibold pl-2 pb-2">{probs.aq}</p>
        <h1 className="2xl pl-3 font-semibold">{probs.dollar}
          <span className="text-gray-400 text-[12px]"><del>$1000.288</del></span>
        </h1>
      </div>
    </div>
}

export default Related
