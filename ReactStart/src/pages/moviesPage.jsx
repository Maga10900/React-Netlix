import { useEffect, useState } from 'react'
import NfxLogo from '../assets/netflixLogo.svg'
import axios from 'axios'
import { useTranslation } from 'react-i18next'
import Card from '../components/Card'
import { useNavigate } from 'react-router-dom'
import { useM_and_sStore } from '../stores/m_and_sStore'
const moviesPage = () => {
  const { setChoice } = useM_and_sStore()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [movies, setMovies] = useState([])

  const getMovies = async () => {
    try {
      const res = await axios.get(`api/movie/trending`)
      setMovies(res.data)
    }
    catch (error) {
      console.error("Error Fetching Movies", error)
    }
  }

  useEffect(() => {
    setChoice('movie')
    getMovies()
  }, [])

  const handleClickHome = () => {
    navigate("/homepage")
  }
  const handleClickTvShows = () => {
    navigate("/tv-shows")
  }

  return (
    <div className='flex flex-col bg-black w-full h-screen text-white gap-10'>
      <nav className='w-full  px-[100px] flex items-center '>
        <img className='w-40 h-[48px] mt-5 mr-20' src={NfxLogo} alt="NetlixLogo" />
        <div className='flex gap-7 pt-7 text-2xl hover:cursor-pointer'>
          <h2 onClick={handleClickHome} className='hover:cursor-pointer ' >{t("home")}</h2>
          <h2 onClick={handleClickTvShows} className='hover:cursor-pointer'>{t("tv")}</h2>
          <h2 className='hover:cursor-pointer font-bold'>{t("movie")}</h2>
        </div>
      </nav>

      <div className='w-full grid grid-cols-5 px-[100px] gap-4'>
        {movies.map((movie) => <Card key={movie.id} item={movie} />)}
      </div>
    </div>
  )
}

export default moviesPage