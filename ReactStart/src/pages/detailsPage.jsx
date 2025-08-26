import { useLocation } from "react-router-dom";
import { useM_and_sStore } from "../stores/m_and_sStore"
import { useAccessTokenStore } from "../stores/accessTokenStore";
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from "react";
import axios from "axios";
import SimilarCard from "../components/SimilarCard";
import Category from "../components/Category";


const detailsPage = () => {
    const location = useLocation();
    const [ytVideo_Obj, setYtVideo_Obj] = useState({})
    const [categories, setCategories] = useState([])
    const [similarShows, setSimilarShows] = useState([])
    const [index, setIndex] = useState(7)
    const [sIndex, setsIndex] = useState(0)
    const { choice } = useM_and_sStore()
    const { accessToken } = useAccessTokenStore()
    const { item } = location.state || {}
    const checkMinus = () => {
        if (sIndex > 0) {
            setsIndex(prev => prev - 1);
            setIndex(prev => prev - 1);
        }
    };
    const checkPlus = () => {
        if (index < similarShows.length) {
            setsIndex(prev => prev + 1);
            setIndex(prev => prev + 1);
        }
    };
    //https://ilkinibadov.com/api/v1/movie/:id/trailers
    const getDetailById = async () => {
        try {
            console.log('You are getting Details of Movie \n', accessToken)
            const res = await axios.get(`api/${choice}/${item.id}/details`, {
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${accessToken}`,
                }
            })
            console.log(res.data)
            setCategories(res.data.genres)
        }
        catch (error) {
            console.error("Error Fetching Movie by Id", error)
        }
    }
    //https://ilkinibadov.com/api/v1/movie/:id/similar
    const getSimilarTvShowsById = async () => {
        try {
            console.log('You are getting Similar Tw shows \n', accessToken)
            const res = await axios.get(`api/${choice}/${item.id}/similar`, {
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${accessToken}`,
                }
            })
            setSimilarShows(res.data)
        }
        catch (error) {
            console.error("Error Fetching Similar Shows by Id", error)
        }
    }
    const getTrailerById = async () => {
        try {
            if (accessToken != '') {
                console.log('You are getting trailer\'s ID \n', accessToken)
                const res = await axios.get(`api/${choice}/${item.id}/trailers`, {
                    headers: {
                        Accept: "application/json",
                        Authorization: `Bearer ${accessToken}`,
                    }
                })
                setYtVideo_Obj(res.data[0])
            }
            else {
                console.log('accesToken is empty')
            }
        }
        catch (error) {
            console.error("Error Fetching Movie Trailer by Id", error)
        }
    }
    useEffect(() => {
        setIndex(7)
        setsIndex(0)
        getTrailerById()
        getDetailById()
        getSimilarTvShowsById()
        console.log(item.title)
    }, [item])
    return (
        <div className="w-full h-full flex flex-col items-center bg-black">
            <div className="w-[800px] h-[400px] aspect-video overflow-hidden shadow">
                <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${ytVideo_Obj.key}`}
                    title={ytVideo_Obj.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
            <div className="w-full h-full flex flex-col gap-5 text-white px-[40px]">
                <h2 className="text-4xl/[40px] mt-4">{item.title}</h2>
                <div className="flex gap-2">
                    {categories.map((txt) => <Category key={txt.id} text={txt.name} />)}
                </div>
                <span className="text-[16px]">{item.overview}</span>
            </div>
            <div className='flex w-full mt-5 mb-10'>
                <button onClick={checkMinus} className='w-10 h-[112px] border border-[#18181B] bg-[#18181B] rounded-full p-1 mr-7 mt-[76px]'><ChevronLeft /></button>
                <div className='w-full flex text-white gap-5'>
                    {similarShows.slice(sIndex, index).map((movie) => <SimilarCard key={movie.id} item={movie} />)}
                </div>
                <button onClick={checkPlus} className='w-10 h-[112px] border border-[#18181B] bg-[#18181B] rounded-full p-1 mt-[76px]'><ChevronRight /></button>
            </div>
        </div>
    )
}

export default detailsPage