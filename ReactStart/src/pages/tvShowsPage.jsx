import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import NfxLogo from '../assets/netflixLogo.svg'
import Card from '../components/Card'
import { useNavigate } from 'react-router-dom'
import { useM_and_sStore } from '../stores/m_and_sStore'
const tvShowsPage = () => {
    const { setChoice } = useM_and_sStore()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [tvShows, setTvShows] = useState([])

  const getTvShows = async () => {
    try {
      const res = await axios.get(`api/tv/trending`)
      setTvShows(res.data)
    }
    catch (error) {
      console.error("Error Fetching Movies", error)
    }
  }

  const handleClickMovies = () => {
    navigate("/movies")
  }
  const handleClickHome = () => {
    navigate("/homepage")
  }
  useEffect(() => {
    setChoice("tv")
    getTvShows()
  }, [])

  return (
    <div className='flex flex-col bg-black w-full h-screen text-white gap-10'>
      <nav className='w-full  px-[100px] flex items-center '>
        <img className='w-40 h-[48px] mt-5 mr-20' src={NfxLogo} alt="NetlixLogo" />
        <div className='flex gap-7 pt-7 text-2xl hover:cursor-pointer'>
          <h2 onClick={handleClickHome} className='hover:cursor-pointer ' >{t("home")}</h2>
          <h2 className='hover:cursor-pointer font-bold'>{t("tv")}</h2>
          <h2 onClick={handleClickMovies} className='hover:cursor-pointer'>{t("movie")}</h2>
        </div>
      </nav>

      <div className='w-full grid grid-cols-5 px-[100px] gap-4'>
        {tvShows.map((show) => <Card key={show.id} item={show} />)}
      </div>
    </div>
  )
}

export default tvShowsPage