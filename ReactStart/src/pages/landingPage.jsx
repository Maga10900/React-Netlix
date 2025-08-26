import bg from '../assets/bg.png';
import NavBar from '../components/NavBar'
import { useTranslation } from 'react-i18next'
import Arrow from '../assets/arrow.png'
import M_and_S from '../components/M_and_S';
import R_To_Join from '../components/R_To_Join';
import Faq_Part from '../components/Faq_Part';
import { useAccessTokenStore } from '../stores/accessTokenStore';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FooterLanding from '../components/FooterLanding';
const landingPage = () => {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false);
  const registerEmail = useRef()
  const chLogin = useRef()
  const { accessToken } = useAccessTokenStore()
  const handleClick = () => {
    if (accessToken === "") {
      navigate("/sign-up", { state: { registerEmail: registerEmail.current.value } })
    }
    else {
      setVisible(true)
      setTimeout(() => {
        setVisible(false)
      }, 3000);
    }
  }

  return (
    <div className='relative w-full h-full bg-cover' style={{ backgroundImage: `url(${bg})` }}>
      <NavBar />
      <div className='w-full flex text-white justify-center items-center text-center'>
        <div className='w-full max-w-[580px] mt-40'>
          <h1 className='text-5xl/[65px] font-black '>{t("entryTitle")}</h1>
          <h3 className='mt-5 text-[20px]/[30px] font-semibold '>{t("subscriptionInfo")}</h3>
          <p className='mt-7 text-4/6'>{t("emailPrompt")}</p>
          <div className='mt-5 flex gap-2'>
            <input ref={registerEmail} className='w-[372px] h-[55px] text-white border rounded-sm p-4' placeholder={t('enEm')} type='email'></input>
            <div className='relative flex hover:cursor-pointer'>
              <button onClick={handleClick} className='w-[200px] h-[55px] bg-[#E50914] border border-[#E50914] rounded-sm text-white py-3 hover:cursor-pointer pr-9'>{t('getStarted')}</button>
              <img className='absolute w-3 h-5 right-10 top-4.5' src={Arrow} alt="" />
            </div>
            {visible && (<span ref={chLogin} className='absolute text-sm text-red-400 mt-15'>{t("alreadyLogged")}</span>)}
          </div>
        </div>
      </div>
      <div className='flex flex-col w-full h-full mt-60 bg-black'>
        <div className='w-full h-[100px]  border-t-5 border-[#DC2626] rounded-t-[80px] bg-linear-to-t from-black to-[#172554]'></div>
        <div className='bg-black h-full w-full mb-[100px]'>
          <M_and_S />
        </div>

        <div className='w-full h-full mb-[64px]'>
          <R_To_Join />
        </div>

        <div className='w-full h-full'>
          <Faq_Part />
        </div>

        <div className='w-full h-full'>
          <FooterLanding/>
        </div>


      </div>

    </div>
  )
}

export default landingPage