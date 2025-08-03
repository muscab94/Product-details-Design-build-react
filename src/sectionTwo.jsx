
import { useState } from "react";

function SectionTwo() {
  const [open, setOpen] = useState("desc");

  return (
    <div className="">
      <div className="">
        {/* DESKTOP */}
        <div className="sm:flex relative hidden  ml-[33%] gap-10 text-2xl mb-[100px]">
          <h1 onClick={() => setOpen("desc")}>Description</h1>
          <h1 onClick={() => setOpen("spec")}>Specification</h1>
          <h1 onClick={() => setOpen("rev")}>Reviews</h1>
        </div>

        <hr className="border-gray-400 hidden sm:flex border-[1.2px] mb-5 relative w-[70%] ml-48 -mt-16" />
        <hr className="border-red-500 hidden sm:flex border-[1.2px] mb-10 absolute top-[1264px] w-32 ml-[445px]" />

        <div className="mb-[100px] sm:flex hidden">
          <p
            style={{ display: open === "desc" ? "block" : "none" }}
            className="w-[75%] ml-40 mt-10"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
            doloribus nam autem! Placeat iste assumenda ea repellendus optio
            doloribus distinctio iusto illo asperiores ad cupiditate vero modi
            error suscipit, unde, ut deserunt aspernatur. Cumque earum at quos
            officia possimus porro debitis laboriosam, eos, sunt nam ducimus
            temporibus accusantium deleniti omnis. Numquam minima suscipit
            eveniet voluptas facilis autem tempora aliquid culpa atque quae
            amet fugiat modi soluta tenetur, similique dolorum praesentium.
          </p>

          <p
            style={{ display: open === "spec" ? "block" : "none" }}
            className="w-[75%] ml-40 mt-10"
          >
            Buying and Selling is a basic form of trade where goods or services
            are exchanged for money or other items. It involves two or more
            parties making an agreement based on price, quality, and delivery
            terms. Trust and honesty are key in every transaction. For example,
            if someone buys a phone, they expect it to work properly, and the
            seller expects to receive the agreed payment. Fair trade helps grow
            the economy and builds strong relationships between people and
            businesses.
          </p>

          <p
            style={{ display: open === "rev" ? "block" : "none" }}
            className="w-[75%] ml-40 mt-10"
          >
            Trade and Exchange play an important role in daily life. Buying and
            selling allow people to get what they need by offering something in
            return, usually money. A successful transaction requires clear
            agreement between the buyer and the seller — including the price,
            condition of the product, and time of delivery. Honest trade builds
            trust, supports business growth, and helps communities develop
            stronger economies.
          </p>
        </div>
      </div>

      {/* MOBILE */}
      <div className="sm:hidden flex relative ml-[40px] gap-5 text-xl mb-[0px]">
        <h1 onClick={() => setOpen("desc")}>Description</h1>
        <h1 onClick={() => setOpen("spec")}>Specification</h1>
        <h1 onClick={() => setOpen("rev")}>Reviews</h1>
      </div>

      <hr className="border-gray-400 sm:hidden border-[1.2px] relative w-[90%] ml-5 mt-10 mb-0" />
      <hr className="border-red-700 sm:hidden border-[1.2px] absolute left-10 top-[1620px] mb-32 w-28" />

      <div className="mb-[100px] sm:hidden">
        <p style={{ display: open === "desc" ? "block" : "none" }} className="ml-3 mt-10">
          Lorem ipsum dolor sit modi error suscipit, , eos, sunt nam ducimus
          temporibus accusantium deleniti omnis. Numquam minima suscipit
          eveniet voluptas facilis autem tempora aliquid culpa atque quae amet
          fugiat modi soluta tenetur, similique dolorum praesentium.
        </p>

        <p style={{ display: open === "spec" ? "block" : "none" }} className="ml-3 mt-10">
          Buying and Selling is a basic form of trade where goods or services
          are exchanged for money or other items. It involves two or more
          parties making an agreement based on price, quality, and delivery
          terms. every transaction. For example, if someone buys a phone, they
          between people and businesses.
        </p>

        <p style={{ display: open === "rev" ? "block" : "none" }} className="ml-3 mt-10">
          Trade and Exchange play an important role in daily life. Buying and
          selling allow people to get what they need by offering something in
          return, usually money. A successful transaction requires clear
          agreement between the buyer and the seller — including the price,
          condition of the product, and time of delivery. Honest trade builds
          trust, supports business growth, and helps communities develop
          stronger economies.
        </p>
      </div>
    </div>
  );
}

export default SectionTwo;
