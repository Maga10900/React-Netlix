import React from 'react'

const InfoCard = ({ title, desc, img }) => {
  return (
    <div className='relative flex flex-col w-[290px] h-[270px] border border-transparent rounded-2xl bg-gradient-to-br from-[#192247] to-[#210E17] py-4 gap-4'>
      <h3 className='px-4 text-white text-2xl/[32px] font-bold '>{title}</h3>
      <p className='px-4 text-white text-[16px]/[24px]'>{desc}</p>
      <img className='absolute w-[72px] h-[72px] right-2 bottom-2' src={img} />
    </div>
  )
}

export default InfoCard