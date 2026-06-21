"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Film } from "lucide-react"
import PATH from "@/components/Path"

export default function NotFound() {
    const router = useRouter()

    return (
        <div className="w-full min-h-screen bg-[#0a0a0c] text-white flex flex-col items-center justify-center px-4">

            <div className="flex items-center gap-1 mb-10">
                <Film className="w-10 h-10 text-amber-400" />
                <span className="text-[32px] font-bold text-white">
                    Cinema
                    <span className="text-amber-400">Mix</span>
                </span>
            </div>

            <h1 className="text-[120px] font-black leading-none text-amber-400 drop-shadow-lg">
                404
            </h1>
            <h2 className="text-2xl font-bold text-white mt-4 mb-3">
                Sahifa topilmadi
            </h2>
            <p className="text-gray-400 text-[15px] text-center max-w-md mb-10">
                Siz izlayotgan sahifa mavjud emas yoki o'chirib yuborilgan. Bosh sahifaga qaytib, kinolardan bahramand bo'ling.
            </p>

            <div className="flex items-center gap-4">
                <Link href={PATH.home} className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 h-12 rounded-xl flex items-center gap-2 duration-200 active:scale-[0.98] shadow-lg shadow-amber-400/20" >
                    Bosh sahifaga
                </Link>
                <button onClick={() => router.back()} className="border border-white/10 hover:border-amber-400/50 text-white font-bold px-8 h-12 rounded-xl duration-200 active:scale-[0.98] bg-white/5">
                    Orqaga
                </button>
            </div>
        </div>
    )
}