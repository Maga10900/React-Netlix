import { useEffect, useState } from 'react'
import { useAccessTokenStore } from '../stores/accessTokenStore'
import { useM_and_sStore } from '../stores/m_and_sStore'
import { useNavigate } from 'react-router-dom'
const SimilarCard = ({ item }) => {
    const { accessToken } = useAccessTokenStore()
    const { choice } = useM_and_sStore()
    const navigate = useNavigate()
    const handleClick = async (e) => {
        e.preventDefault()
        if (accessToken != '') {
            navigate("/details", { state: { item: item } })
        }
        else {
            console.log('accesToken is empty')
        }
    }
    return (
        <div>
            <img onClick={handleClick} className='transition delay-100 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 object-cover cursor-pointer w-[180px] h-[250px] rounded-lg' src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`} alt="" />
        </div>
    )
}

export default SimilarCard