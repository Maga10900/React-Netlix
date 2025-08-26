import React, { useEffect, useRef, useState } from 'react'
import SignBg from '../../assets/signBg.jpg'
import NfxLogo from '../../assets/netflixLogo.svg'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAccessTokenStore } from '../../stores/accessTokenStore'
import Footer from './Footer'
import axios from 'axios'
const Register = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const autoRegEmail = useRef()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const { setAccessToken } = useAccessTokenStore()
  const location = useLocation();
  const {registerEmail} = location.state || {};
  const handleClick = async (e) => {
    e.preventDefault()
    try {
      console.log(username, email, password)
      const res = await axios.post('api/auth/signup', { "username": username, "email": email, "password": password })
      setAccessToken(res.data.accessToken)
      navigate('/homepage')
    }
    catch (error) {
      // console.error("Error while Sign up", error)
      console.log("Full error:", error);

      // Cavabın içini yoxla
      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);
        console.log("Errors:", error.response.data.errors);
      } else {
        console.log("No response from server. General error:", error.message);
      }
    }
  }
  useEffect(() => {
       autoRegEmail.current.defaultValue = registerEmail
    }, [location.state])
  return (
    <div>

      <div className='w-full h-full flex flex-col px-[168px] py-6 bg-blend-screen' style={{ backgroundImage: `url(${SignBg})` }}>
        <img onClick={() => navigate('/')} className='w-[148px] h-10 hover:cursor-pointer' src={NfxLogo} alt="" />
        <div className='flex flex-col px-17 w-full h-screen items-center'>
          <div className='w-[450px] h-[551px] flex flex-col items-center px-[68px] bg-[#000000]/70 border border-transparent rounded-sm py-12'>

            <h2 className='text-white font-bold text-3xl mb-[29px] w-full text-left'>{t('signUpButton')}</h2>
            <div className='flex flex-col gap-4'>
              <input value={username} onChange={(e) => setUsername(e.target.value)} className='w-[314px] text-white border rounded-sm p-4' placeholder={t('userName')} type='text'></input>
              <input ref={autoRegEmail} value={email} onChange={(e) => setEmail(e.target.value)} className='w-[314px] text-white border rounded-sm p-4' placeholder={t('emailPH')} type='email'></input>
              <input value={password} onChange={(e) => setPassword(e.target.value)} className='w-[314px] text-white border rounded-sm p-4' placeholder={t('passPH')} type='password'></input>
              <button onClick={handleClick} className='hover:cursor-pointer w-[314px] bg-[#E50914] border border-[#E50914] rounded-sm text-white py-3'>{t('signUpButton')}</button>
            </div>
            <div className='flex gap-0.5 mt-[31px]'>
              <p className='text-white/70 '>{t('aHA')}</p>
              <p onClick={() => navigate('/sign-in')} className='text-white text-base font-medium hover:cursor-pointer'>{t('signInButton')}</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Register