"use client"
import { Search, Play, Star, Calendar, Clock, Heart, Loader2 } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useContext, useState, useMemo, useEffect, type ChangeEvent } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import PATH from '@/components/Path'
import { getApi } from '@/services/page'
import { Context } from '@/context/Context'
import { Root2 } from '@/@types/page'

// TVMaze search/shows javobining bitta elementi
type TvMazeSearchResult = {
    score: number
    show: Root2['show']
}

export default function Movies() {
    const { data: movies } = useQuery<Root2[]>({
        queryKey: ['movies'],
        queryFn: getApi,
    })
    const router = useRouter()
    const pathname = usePathname()
    const movieName = pathname.split('/')[2]
    const { likes = [], toggleLike } = useContext(Context)
    const [searchValue, setSearchValue] = useState<string>('')
    const [selectedYear, setSelectedYear] = useState<string>('')

    const [searchResults, setSearchResults] = useState<Root2[] | null>(null)
    const [isSearching, setIsSearching] = useState<boolean>(false)

    // Har harf yozilganda TVMaze API'ga so'rov yuboramiz (live search)
    useEffect(() => {
        const query = searchValue.trim()

        if (!query) {
            setSearchResults(null)
            setIsSearching(false)
            return
        }

        let cancelled = false
        setIsSearching(true)

        const timeoutId = setTimeout(async () => {
            try {
                const res = await fetch(
                    `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
                )
                const data: TvMazeSearchResult[] = await res.json()

                if (!cancelled) {
                    setSearchResults(data.map((item) => ({ show: item.show } as Root2)))
                }
            } catch (err) {
                if (!cancelled) {
                    setSearchResults([])
                }
            } finally {
                if (!cancelled) {
                    setIsSearching(false)
                }
            }
        }, 0) // har harfda darhol so'rov; agar tarmoqqa yengillik kerak bo'lsa bu qiymatni 200-300 ga oshiring

        return () => {
            cancelled = true
            clearTimeout(timeoutId)
        }
    }, [searchValue])

    const baseList = searchValue.trim() ? (searchResults ?? []) : (movies ?? [])

    // Yil filtri uchun variantlarni ham API'dan kelgan ma'lumotdan (movies) hisoblaymiz
    const availableYears = useMemo(() => {
        const years = new Set<string>()
        ;(movies ?? []).forEach((item) => {
            const y = item.show.premiered?.slice(0, 4)
            if (y) years.add(y)
        })
        return Array.from(years).sort((a, b) => Number(b) - Number(a))
    }, [movies])

    const filteredMovies = useMemo(() => {
        return baseList.filter((item: Root2) => {
            const matchesYear =
                selectedYear === '' || selectedYear === 'Hammasi'
                    ? true
                    : item.show.premiered?.startsWith(String(selectedYear))
            return matchesYear
        })
    }, [baseList, selectedYear])

    function handleSearch(e: ChangeEvent<HTMLInputElement>) {
        setSearchValue(e.target.value)
    }

    function handleYearFilter(e: ChangeEvent<HTMLSelectElement>) {
        setSelectedYear(e.target.value)
    }

    return (
        <div className="w-full min-h-screen bg-[#0a0a0c] text-white pt-5 px-4 pb-16">
            <div className="max-w-300 mx-auto mb-5">
                <span className="flex items-center gap-1 text-[14px]">
                    <span onClick={() => router.push(PATH.movies)} className="cursor-pointer duration-300 hover:text-amber-400 text-gray-400" >
                        Kinolar
                    </span>/
                    {movieName && (
                        <>
                            <span className="text-gray-600">/</span>
                            <span className="text-white font-medium">
                                {decodeURIComponent(movieName)}
                            </span>
                        </>
                    )}
                </span>
            </div>

            <div className="max-w-7xl mx-auto mb-12 flex gap-4 justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="relative w-full">
                    <input value={searchValue} onChange={handleSearch} type="text" placeholder="Kinolarni qidirish..." className="w-full bg-[#121214] border border-white/10 rounded-xl py-3 pl-11 pr-10 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-amber-400 transition" />
                    <Search className="absolute left-4 top-3.5 text-gray-500 w-4 h-4" />
                    {isSearching && (
                        <Loader2 className="absolute right-4 top-3.5 text-amber-400 w-4 h-4 animate-spin" />
                    )}
                </div>
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    <select value={selectedYear} onChange={handleYearFilter} className="bg-[#121214] border border-white/10 rounded-xl py-2.5 px-4 text-[14px] text-gray-300 focus:outline-none focus:border-amber-400 cursor-pointer" >
                        <option value="">Yil: Hammasi</option>
                        {availableYears.map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-amber-400 rounded-full" />
                    {searchValue.trim() ? `Topilganlar` : "Barcha Kinolar"}
                </h2>

                {searchValue.trim() && !isSearching && filteredMovies.length === 0 && (
                    <p className="text-gray-400 text-sm">Hech narsa topilmadi.</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredMovies?.map((movie: Root2) => (
                        <div key={movie.show?.id} onClick={() => router.push(`${PATH.movies}/${encodeURIComponent(movie.show.name)}`)} className="cursor-pointer group relative bg-[#121214] border border-white/5 rounded-2xl overflow-hidden duration-300 hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-400/5 flex flex-col justify-between" >
                            <div className="relative w-full h-90 overflow-hidden">
                                <img src={movie.show.image?.original || "/filmImg.png"} alt={movie.show.name} className="w-full h-full object-cover duration-300 group-hover:scale-105" />
                                <div className="absolute from-[#121214] via-transparent to-transparent opacity-80" />
                                <div className="absolute flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                                    <div className="w-14 h-14 bg-amber-400 rounded-full flex items-center justify-center text-black shadow-lg scale-75 group-hover:scale-100 duration-300">
                                        <Play className="w-6 h-6 fill-black ml-0.5" />
                                    </div>
                                </div>
                                <button onClick={(e) => { e.stopPropagation(); toggleLike(movie) }} className="absolute cursor-pointer curp top-3 right-3 w-9 h-9 flex items-center justify-center bg-black/50 backdrop-blur-md rounded-full hover:scale-110 duration-300" >
                                    <Heart className={`w-4.5 h-4.5 transition-colors duration-300 ${likes.some((item) => item.show.id === movie.show.id) ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                                </button>
                            </div>
                            <div className="p-4 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-lg font-bold line-clamp-1 group-hover:text-amber-400">
                                        {movie.show.name}
                                    </h3>
                                    <div className="flex items-center gap-3 text-[12px] text-gray-400 mt-2">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {movie.show.premiered}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            {movie.show.weight}min
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-1 text-amber-400 text-[14px] font-semibold">
                                        <Star className="w-4 h-4 fill-amber-400" />
                                        {movie.show.rating.average || 4.6}
                                    </div>
                                    <span className="text-xs text-gray-500 font-medium group-hover:text-gray-300">
                                        Tomosha qilish →
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}