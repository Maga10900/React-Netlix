import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useM_and_sStore } from '../stores/m_and_sStore'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Card from './Card'
import axios from 'axios'
const M_and_S = () => {
    const { t } = useTranslation()
    const { choice, setChoice } = useM_and_sStore()
    const [movies, setMovies] = useState([])
    const [index, setIndex] = useState(5)
    const [sIndex, setsIndex] = useState(0)

    const checkMinus = () => {
        if (index != 5 && sIndex != 0) {
            setIndex(prevIndex => prevIndex - 5)
            setsIndex(prevS => prevS - 5)
        }
    }
    const checkPlus = () => {
        if (index != 10 && sIndex != 5) {
            setIndex(prevIndex => prevIndex + 5)
            setsIndex(prevS => prevS + 5)
        }
    }
    const getMovies = async () => {
        try {
            const res = await axios.get(`api/${choice}/trending`)
            setMovies(res.data)

        }
        catch (error) {
            console.error("Error Fetching Movies", error)
        }
    }

    useEffect(() => {
        getMovies()
    }, [choice])
    return (
        <div className='w-full flex flex-col text-white'>
            <h3 className='px-[144px] text-2xl/[32px] font-semibold mb-4'>{t("trendingNow")}</h3>
            <select className='ml-[144px] text-white w-[110px] h-[33px] bg-[#27272A] border border-[#A1A1AA] rounded-sm' value={choice} onChange={(e) => setChoice(e.target.value)} >
                <option value="movie">{t("movie")}</option>
                <option value="tv">{t("tv")}</option>
            </select>
            <div className='flex w-full px-[104px] mt-5'>
                <button onClick={checkMinus} className='w-10 h-[112px] border border-[#18181B] bg-[#18181B] rounded-full p-1 mr-7 mt-[76px]'><ChevronLeft /></button>
                <div className='w-full flex text-white gap-10'>
                    {movies.slice(sIndex, index).map((movie,) =><Card key={movie.id} item={movie} />)}
                </div>
                <button onClick={checkPlus} className='w-10 h-[112px] border border-[#18181B] bg-[#18181B] rounded-full p-1 mt-[76px]'><ChevronRight /></button>
            </div>
        </div>
    )
}

export default M_and_S