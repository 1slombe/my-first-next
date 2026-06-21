"use client"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Film, Heart } from "lucide-react"
import { useContext } from "react"
import { Context } from "@/context/Context"
import PATH from "@/components/Path"

function Headers() {
  const router = useRouter()
  const pathname = usePathname()
  const { likes = [] } = useContext(Context)

  return (
    <div className="bg-black p-4 border-b border-[#0f0f0f]">
      <header className="max-w-300 mx-auto">
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-1 cursor-pointer">
            <Film className="w-8 h-8 text-amber-400" />
            <span className="text-[28px] font-bold text-white">
              Cinema<span className="text-amber-400">Mix</span>
            </span>
          </div>

          <nav className="flex items-center gap-10">
            <Link href={PATH.home} className={`text-[14px] font-bold duration-300 hover:text-amber-400 ${ pathname === PATH.home ? "text-amber-400 scale-[1.2]" : "text-white"}`}>
              Bosh Sahifa
            </Link>
            <Link href={PATH.movies} className={`text-[14px] font-bold duration-300 hover:text-amber-400 ${ pathname === PATH.movies ? "text-amber-400 scale-[1.2]" : "text-white" }`} >
              Kinolar
            </Link>
          </nav>

          <div onClick={() => router.push(PATH.favorites)} className="relative cursor-pointer">
            <Heart className="w-8 h-8 text-white hover:scale-[1.1] hover:text-amber-400 duration-300" />
            <span className="bg-red-500 p-1 text-white text-[8px] rounded-full absolute top-0 left-5">
              {likes.length}
            </span>
          </div>

        </div>
      </header>
    </div>
  )
}

export default Headers