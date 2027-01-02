import { FaSearch, FaShoppingBag } from "react-icons/fa";
import cap from "../images/photo_2026-12-30_11-26-19.jpg"
import { IoMenu } from "react-icons/io5";
import { useState } from "react";
import { LuX } from "react-icons/lu";
import { TfiLayoutLineSolid } from "react-icons/tfi";
import { IoIosArrowBack } from "react-icons/io";
import { FaDiamond } from "react-icons/fa6";


export default function Nav() {
  const links2 = [
  { name: "التورت", href: "/products", price: 320, count: 8 },
  { name: "الكيك", href: "/products", price: 260, count: 22 },
  { name: "الحلويات الشرقية", href: "/products", price: 180, count: 14 },
  { name: "المناسبات", href: "/products", delivery: "كيك على حسب الطلب · 48 ساعة" },
  { name: "التوصيل", href: "/", delivery: "نص ساعة داخل الزقازيق" },
];
    const links=[
        {name:"التوصيل",href:"/"},
        {name:"المناسبات",href:"/products"},
        {name:"الحلويات الشرقية",href:"/products"},
        {name:"الكيك",href:"/products"},
        {name:"التورت",href:"/products"},
    
    ]
    const [isOpen,setOpen] = useState(false);
   
   
  return (
    <>
    <div className="w-full h-14 sm:h-20.25 bg-(--dark-color) flex items-center justify-between px-3 lg:px-26 border border-yellow-900 fixed">
        <div className={`w-max sm:hidden duration-300 border p-1 rounded cursor-pointer ${isOpen==true?"border-(--main-color) bg-amber-600/25":"border-yellow-900"}`}>
            
            <IoMenu onClick={()=>setOpen(!isOpen)} className={`text-(--third-color) text-2xl block sm:hidden duration-1000 ${isOpen==true?"hidden":""}` } />
            <LuX onClick={()=>setOpen(!isOpen)} className={`text-(--third-color) text-2xl  duration-1000   ${isOpen==true?"block":"hidden"}` } />
        </div>

        {/* بدايه السله و البحث */}
    <div className="flex gap-3 items-center ">
        <div className="flex rounded relative justify-center items-center sm:gap-3  w-29.57 h-9 border border-yellow-900 border-0.5 p-2 sm:p-5">
        <div className="rounded-[100%]  absolute -top-2 -right-2  w-4 h-4 bg-(--main-color) text-(--third-color) font-almarai flex items-center justify-center sm:hidden">
            <p className="text-[11px]">0</p>

        </div>

        <div className="rounded-[100%] hidden  w-5 h-5 bg-(--main-color) text-(--third-color) font-almarai sm:flex items-center justify-center">
            <p className="text-sm ">0</p>
        </div>

        <div className="text-(--third-color) font-almarai text-sm">
            <p className="hidden sm:block">السلة</p>

        </div>
        <div className="text-(--third-color) font-almarai text-sm">
            <FaShoppingBag />
        </div>

        </div>
        <div className=" rounded flex items-center text-(--third-color) font-almarai sm: border border-yellow-900 border-0.5 p-2 sm:p-5 h-9 text-sm">
            <FaSearch />
        </div>

    </div>
        {/* نهايه السله و البحث */}

        {/* بداية اللينكات */}
        <div>
            <ul className="sm:flex lg:gap-10 md:gap-7 sm:gap-2 hidden">
                {links.map((el)=>(
                    <li key={el.href}>
                        <a href={el.href} className="text-(--third-color) font-almarai text-sm">
                            {el.name}
                        </a>
                    </li>
                ))}
            </ul>
        </div>

        {/* نهاية اللينكات */}

        {/* بدايه اللوجو */}
        <div className="flex items-center">
            <div>
                <p className="text-(--third-color) font-ruqaa lg:text-2xl md:text-xl sm:lg flex justify-end">فتافيت السكر</p>
                <p className="text-(--fourth-color) font-almarai text-[8px]  lg:text-[12px] md:text-[8px] sm:text-[6px]">PÂTISSERIE · ZAGAZIG</p>
            </div>
                <img className=" lg:w-12 md:w-10 sm:w-8 lg:h-12 md:h-10 sm:h-8 w-11 h-11   mix-blend-screen" src={cap} alt="logo" />
        </div>

        {/* نهاية اللوجو */}

       

    </div>
    {/* بداية صفحة اللينكات */}
    <div className={`fixed top-14 p-4 w-full min-h-dvh bg-(--dark-color)  ${isOpen==true?"translate-x-0" : "translate-x-full"} duration-500 md:hidden`}>
        <div className="flex justify-between ">
          <p className="text-(--secondary-color)/60 text-sm">اضغط للتصفح</p>

          <p className="flex items-center gap-2 text-(--fourth-color) text-sm"> أقسام المتجر<TfiLayoutLineSolid/></p>
        </div>

        <div className="text-right overflow-y-auto max-h-[calc(100dvh-3.5rem)]"> 
             <ul className="mt-8 ">
                {links2.map((el)=>(
                    
                    <li key={el.href} className="relative py-5 border-t border-(--fourth-color)/15 flex items-center justify-end gap-2">
                        <IoIosArrowBack className="text-left absolute left-0 text-(--secondary-color)/55" />
 
                        <div>
                             <a href={el.href} className="text-(--third-color)   font-ruqaa text-2xl ">
                            {el.name}
                        </a>
<p dir="rtl" className="text-(--secondary-color)/55 text-sm">
  {el.delivery ?? `${el.count} صنف · من ${el.price} ج.م`}
</p>                        </div>
                        
                       <p className="text-(--fourth-color)">
                           0{links2.length  - 4 + links2.indexOf(el)}
                        </p>
                    </li>

                ))}
            </ul>
            

        </div>
<div className="relative top-2 ">
                <p className=" flex flex-row items-center  border-t border-(--fourth-color)/15 pt-5 " >
                   <FaDiamond className="absolute right-0 text-(--fourth-color) text-[8px]"/>
                   <p className="text-[12px] flex text-(--third-color) absolute right-4" dir="rtl">توصيل خلال ساعه داخل الزقازيق    .  <p className="text-(--secondary-color)/55">من 10 ص ل10 م </p>
                 </p></p>
            </div>
            <div>
                <div className="flex gap-3 relative top-7 justify-center">
                   <button className=" border border-yellow-900 border-0.5 text-white px-9 py-2">واتساب</button>
                    <button className="bg-(--main-color) px-6 py-2 font-almarai font-medium">اطلب دلوقتي</button>
                </div>
                <p></p>
            </div>
         
    </div>
    {/* نهاية صفحة اللينكات */}
    
    </>
  )
}
