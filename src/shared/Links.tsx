import type { ReactNode } from "react"

    type Tlinks={
        name:ReactNode,
        href:string,
        price?:number |string,
        numberOfItem?:number |string,
        delivery?:string,
    }
export default function Links({name,href}:Tlinks) {

  return (
    <>
    <div className="flex">
        <a href={href} className="text-(--third-color) font-almarai text-sm">
            <span >{name}</span>
        </a>
        </div>
        </>
  )
}
