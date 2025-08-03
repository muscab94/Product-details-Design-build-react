
import img1 from "./v1.png"
import img2 from "./v2.png"
import img3 from "./v3.png"
import img4 from "./v4.png"
import ima from "./9babd9b220b5d149a701044cd87ca337590692a6.jpg"

function Footer() {
  return   (
    <div>
    <div className="hidden sm:flex">
    <div className="relative ">
      {/* Hero newsletter background */}
      <div
        className="relative h-[30vh] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/40"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 px-6 pt-10 text-white">
          <div className="flex gap-6 items-start">
            <i className="fa-solid fa-notes-medical text-red-500 text-4xl mt-2"></i>
            <div>
              <h1 className="text-lg md:text-2xl text-red-500 font-bold">
                Join our newsletter and get offers
              </h1>
              <p className="text-md md:text-xl text-red-500">Sign up our newsletter</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              className="w-full sm:w-60 px-3 py-2 text-black text-lg"
              type="text"
              placeholder="Enter your email"
            />
            <input
              className="w-full sm:w-40 px-3 py-2 bg-red-500 text-white font-semibold cursor-pointer"
              type="submit"
              value="Subscribe"
            />
          </div>
        </div>
      </div>

      {/* Footer body */}
      <div className="bg-gray-500 px-6 md:px-10 py-10 text-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div>
            <h1 className="text-xl md:text-2xl pb-2 font-semibold">About Us</h1>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia
              laboriosam repudiandae omnis! Quia, recusandae quisquam!
            </p>
            <div className="pt-5 flex gap-4 text-xl">
              <i className="fa-brands fa-facebook"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-x-twitter"></i>
              <i className="fa-brands fa-linkedin"></i>
            </div>
          </div>

          {[1, 2, 3].map((_, i) => (
            <div key={i}>
              <h1 className="text-xl md:text-2xl pb-2 font-semibold">Information</h1>
              <ul className="space-y-1 text-sm">
                <li>About</li>
                <li>Delivery information</li>
                <li>Privacy policy</li>
                <li>Sales</li>
                <li>Terms & Conditions</li>
                <li>EMI Payment</li>
              </ul>
            </div>
          ))}

          <div>
            <h1 className="text-xl md:text-2xl pb-2 font-semibold">Contact Us</h1>
            <p className="text-sm">If you have any query, please contact us</p>
            <p className="text-red-400 text-sm">needus24@gmail.com</p>
            <div className="flex items-center gap-2 pt-4">
              <i className="fa-solid fa-location-dot"></i>
              <p className="text-sm">California</p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <i className="fa-solid fa-phone"></i>
              <p className="text-sm">252 627719</p>
            </div>
          </div>
        </div>

        <hr className="border-t-[1px] border-white/30 my-6" />

        <div className=" ml-[500px] space-y-4 flex-col sm:flex-row items-center justify-between">
          <div className="flex space-x-3">
            <img className="w-10" src={img1} alt="" />
            <img className="h-5 mt-1" src={img2} alt="" />
            <img className="w-7 mt-1 h-5" src={img3} alt="" />
            <img className="w-8 mt-1 h-5" src={img4} alt="" />
          </div>
          <p className="text-sm  text-gray-300 pt-4 sm:pt-0">
            © 2022. All Rights Reserved
          </p>
        </div>
      </div>
    </div>
    </div>
   
     
     {/* mobile */}
     <div className="sm:hidden ">
        <div className="relative ">
        <img src={ima} alt="" />
        <div className="absolute top-10 flex left-3 space-x-3">
            <i className="fa-solid fa-notes-medical text-red-500 text-4xl mt-2"></i>
        <div className="text-xl pb-2 text-black">
         <h1>Join our newsletter and get offers</h1>
         <p>Sign Up our newslter</p>
         </div>
         </div>
                   <div className="absolute top-32 left-10  sm:flex-row gap-2">
            <input
              className="w-[55%] sm:w-60 px-3 py-2 text-black text-lg"
              type="text"
              placeholder="Enter your email"
            />
            <input
              className="w-[] px-3 py-2 bg-red-500 text-white font-semibold cursor-pointer"
              type="submit"
              value="Subscribe"
            />
          </div>
        </div>
        <div className="bg-slate-800 relative pt-12 pl-5 h-[80vh]">
            <div className="space-y-10">
             <input
              className="w-[90%]  relative bg-gray-500  px-3 py-2 text-white text-2xl"
              type="text"
              placeholder="About Us  " 
            />  <i class="fa-solid fa-chevron-down top-[18px] left-[335px] absolute text-white text-2xl "></i> <br />
                    <input
              className="w-[90%]  relative bg-gray-500  px-3 py-2 text-white text-2xl"
              type="text"
              placeholder="INFORMATION  " 
            />  <i class="fa-solid fa-chevron-down top-[105px] left-[335px] absolute text-white text-2xl "></i> <br />
             <input
              className="w-[90%]  relative bg-gray-500  px-3 py-2 text-white text-2xl"
              type="text"
              placeholder="Account  " 
            />  <i class="fa-solid fa-chevron-down top-[192px] left-[335px] absolute text-white text-2xl "></i> <br />
            <input
              className="w-[90%]  relative bg-gray-500  px-3 py-2 text-white text-2xl"
              type="text"
              placeholder="Store  " 
            />  <i class="fa-solid fa-chevron-down top-[280px] left-[335px] absolute text-white text-2xl "></i> <br />
            <input
              className="w-[90%]  relative bg-gray-500  px-3 py-2 text-white text-2xl"
              type="text"
              placeholder="Contact Us  " 
            />  <i class="fa-solid fa-chevron-down top-[369px] left-[335px] absolute text-white text-2xl "></i> <br />
            </div>
              
              <div className=" ml-[0px] space-y-4 flex-col sm:flex-row items-center justify-between">
          <div className="flex mt-16 ml-20 space-x-3">
            <img className="w-10" src={img1} alt="" />
            <img className="h-5 mt-1" src={img2} alt="" />
            <img className="w-7 mt-1 h-5" src={img3} alt="" />
            <img className="w-8 mt-1 h-5" src={img4} alt="" />
          </div>
          <p className="  text-gray-300 pt-10 pl-12 text-2xl sm:pt-0">
            © 2022. All Rights Reserved
          </p>
        </div>
            
        </div>
     </div>





 </div>



  );
}

export default Footer;
