import axios from 'axios';
import { useEffect, useRef, useState } from 'react'
import NfxLogo from '../assets/netflixLogo.svg'
import { useTranslation } from 'react-i18next';
import { useM_and_sStore } from '../stores/m_and_sStore';
import { useNavigate } from 'react-router-dom';
import { useAccessTokenStore } from '../stores/accessTokenStore';
import { ReceiptRussianRuble } from 'lucide-react';
const homePage = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { choice } = useM_and_sStore()
  const { accessToken } = useAccessTokenStore()
  const [movies, setMovies] = useState([])
  const [movie, setMovie] = useState({})
  const [ytVideo_Obj, setYtVideo_Obj] = useState({})
  const [imgUrl, setImgUrl] = useState('')
  const [title, setTitle] = useState('')
  const [overview, setOverview] = useState('')
  const [index, setIndex] = useState(0);

  const handleClickMovies = () => {
    navigate("/movies")
  }
  const handleClickTvShows = () => {
    navigate("/tv-shows")
  }

  const handleClickMoreInfo = () => {

    console.log(movie)
    navigate("/details", { state: { item: movie } })
  }

  const handleClickPlay = async (e) => {
    e.preventDefault()

    try {
      if (accessToken != '') {
        console.log('You are getting trailer\'s ID from HomePage\n', accessToken)
        const res = await axios.get(`api/${choice}/${movie.id}/trailers`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${accessToken}`,
          }
        })
        setYtVideo_Obj(res.data[0])

        setTimeout(() => {
          window.open(`https://www.youtube.com/embed/${res.data[0].key}`, "_blank");
        }, 600);
      }
      else {
        console.log('accesToken is empty')
      }
    }
    catch (error) {
      console.error("Error Fetching Movie Trailer by Id", error)
    }
  }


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
    getMovies()
  }, [])


  useEffect(() => {
    if (movies.length === 0) return;
    setImgUrl(`https://image.tmdb.org/t/p/original${movies[index].backdrop_path}`);
    setTitle(`${movies[index].title}`);
    setOverview(`${movies[index].overview}`);
    setMovie(movies[index])
    console.log(ytVideo_Obj)
  }, [index, movies]);


  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % movies.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [movies.length]);
  return (
    <div
      className='flex flex-col w-full h-screen bg-center bg-no-repeat text-white' style={{ backgroundImage: `url(${imgUrl})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>

      <nav className='w-full  px-[100px] flex items-center '>
        <img className='w-40 h-[48px] mt-5 mr-20' src={NfxLogo} alt="NetlixLogo" />
        <div className='flex gap-7 pt-7 text-2xl hover:cursor-pointer'>
          <h2 className='hover:cursor-pointer font-bold'>{t("home")}</h2>
          <h2 onClick={handleClickTvShows} className='hover:cursor-pointer'>{t("tv")}</h2>
          <h2 onClick={handleClickMovies} className='hover:cursor-pointer'>{t("movie")}</h2>
        </div>

      </nav>
      <div className='flex flex-col gap-6 w-[750px] px-[100px] py-[60px]'>
        <h1 className='text-7xl/[72px] font-bold w-full'>{title}</h1>
        <div className='flex gap-2'>
          <div className="w-[35px] h-[35px] bg-red-600 flex flex-col items-center justify-center rounded-sm">
            <span className="text-[10px] font-extrabold text-transparent bg-black bg-clip-text leading-none">
              TOP
            </span>
            <span className="text-[16px] font-extrabold text-transparent bg-black bg-clip-text leading-none">
              {title.length}
            </span>
          </div>

          <h3 className='text-2xl font-bold'>{`#${title.length} ${t('in')} ${t(`${choice}`)} `}</h3>
        </div>
        <p className='text-[22px] w-full'>{overview}</p>
        <div className='flex gap-3'>
          <button onClick={handleClickPlay} className='w-fit h-fit rounded-sm text-black font-bold bg-white text-lg px-8 py-3 hover:cursor-pointer'>{t('play')}</button>
          <button onClick={handleClickMoreInfo} className='w-fit h-fit rounded-sm text-white font-bold bg-[#515451] text-lg px-8 py-3 hover:cursor-pointer'>{t('moreInfo')}</button>
        </div>
      </div>

    </div>
  )
}

export default homePage