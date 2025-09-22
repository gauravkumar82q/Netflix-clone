import React, { use, useEffect, useState } from 'react'
import './Player.css'
import { useNavigate, useParams } from 'react-router-dom'


const Player = () => {
  const {id} = useParams();
  const navigate = useNavigate();
  const [apiData,setApiData]=useState({
    name:"",
    key:'',
    published_at:'',
    typeof:'',
  })
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NjMwN2ZiMjkzMjNhY2YyYjhjZTcxMDg5NTc3MWVkMiIsIm5iZiI6MTc1ODM0OTE5OC40OTcsInN1YiI6IjY4Y2U0NzhlOGJmMjM5NDNiNDc0OTE0NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xsGB-KU1VV9YR3YF72O_8pBS4FG0rf_IshIOEndnCe0'
  }
};

  useEffect(()=>{fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));},[])
  return (
    <div className='player'>
      <img src="/public/back_arrow_icon.png"  onClick={()=>{navigate(-2)}}alt="" />
      <iframe width='90%' height='90%' src = {`https://www.youtube.com/embed/${apiData.key}`} title = 'trailer' frameBorder='0' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player