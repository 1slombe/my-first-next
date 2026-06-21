"use client"
import { useQuery } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { getApi } from '@/services/page'
import { Root2 } from '@/@types/page'
import { useContext } from 'react'
import { Context } from '@/context/Context'
import { ArrowLeft, Star, Calendar, Clock, Heart, Tv, Play } from 'lucide-react'

export default function Movie() {
    const { name } = useParams<{ name: string }>()
    const router = useRouter()
    const { likes = [], toggleLike } = useContext(Context)

    const { data: movies } = useQuery<Root2[]>({
        queryKey: ['movies'],
        queryFn: getApi,
    })

    const movie = movies?.find(
        (m) => m.show.name === decodeURIComponent(name)
    )

    if (!movie) return (
        <div className="w-full min-h-screen bg-[#0a0a0c] flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-2 border-amber-400/30 border-t-amber-400 rounded-full animate-spin" />
                <p className="text-gray-400 text-sm">Yuklanmoqda...</p>
            </div>
        </div>
    )

    const isLiked = likes.some((item) => item.show.id === movie.show.id)

    return (
        <div className="bg-[#0a0a0c] min-h-screen flex flex-col items-center">
            <div className="w-full max-w-6xl px-6 py-1 flex-col items-center justify-center">
                <div className="w-full max-w-6xl px-6 pt-3 mb-4">
                    <button onClick={() => router.back()} className="group cursor-pointer flex items-center gap-2 bg-white/5 hover:bg-amber-400/10 border border-white/10 hover:border-amber-400/40 text-gray-300 hover:text-amber-400 transition-all duration-200 text-sm font-semibold px-4 py-2 rounded-full active:scale-[0.97]" >
                        <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                        Orqaga
                    </button>
                </div>
                <div className="grid gap-10 w-full" style={{ gridTemplateColumns: '340px 1fr' }} >
                    <div className="relative" style={{ width: '340px', maxWidth: '100%' }}>
                        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50" style={{ width: '340px', maxWidth: '100%', height: '510px' }} >
                            <img src={movie.show.image?.original || movie.show.image?.medium || "/filmImg.png"} alt={movie.show.name} className='cardmore' onError={(e) => {
                                const target = e.target as HTMLImageElement
                                if (target.src.indexOf('/filmImg.png') === -1) {
                                    target.src = '/filmImg.png'
                                }
                            }} />
                            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <h1 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
                            {movie.show.name}
                        </h1>

                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <span className="flex items-center gap-1.5 bg-amber-400/10 text-amber-400 px-3 py-1.5 rounded-lg text-[13px] font-semibold">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                {movie.show.rating?.average || "N/A"}
                            </span>
                            <span className="flex items-center gap-1.5 bg-white/5 text-gray-300 px-3 py-1.5 rounded-lg text-[13px] border border-white/5">
                                <Calendar className="w-3.5 h-3.5" />
                                {movie.show.premiered || "Noma'lum"}
                            </span>
                            <span className="flex items-center gap-1.5 bg-white/5 text-gray-300 px-3 py-1.5 rounded-lg text-[13px] border border-white/5">
                                <Clock className="w-3.5 h-3.5" />
                                {movie.show.weight ? `${movie.show.weight} min` : "Noma'lum"}
                            </span>
                            <span className="flex items-center gap-1.5 bg-white/5 text-gray-300 px-3 py-1.5 rounded-lg text-[13px] border border-white/5">
                                <Tv className="w-3.5 h-3.5" />
                                {movie.show.status || "Noma'lum"}
                            </span>
                        </div>

                        {movie.show.genres?.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {movie.show.genres.map((genre) => (
                                    <span key={genre} className="text-[12px] font-medium border border-amber-400/30 text-amber-400 px-3 py-1 rounded-full bg-amber-400/5" >
                                        {genre}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="h-px bg-white/10 mb-6" />

                        {movie.show.summary && (
                            <div className="mb-8">
                                <h2 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
                                    Tavsif
                                </h2>
                                <p className="text-gray-400 leading-7 text-[15px] max-w-2xl" dangerouslySetInnerHTML={{ __html: movie.show.summary }} />
                            </div>
                        )}

                        <div className="flex items-center gap-3 mt-auto pt-4">
                            <button className="flex items-center gap-2 px-6 h-12 rounded-xl font-bold text-[14px] bg-amber-400 text-black hover:bg-amber-300 duration-200 active:scale-[0.98]" >
                                <Play className="w-5 h-5 fill-black" />
                                Tomosha qilish
                            </button>
                            <button onClick={() => toggleLike(movie)} className={`flex items-center gap-2 px-6 h-12 rounded-xl font-bold text-[14px] duration-200 active:scale-[0.98] border ${isLiked? 'bg-red-500/10 border-red-500/50 text-red-500': 'bg-white/5 border-white/10 text-white hover:border-red-500/50 hover:text-red-500'}`}>
                                <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500' : ''}`} />
                                {isLiked ? "Saqlangan" : "Saqlash"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}