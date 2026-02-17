import React, { useEffect, useRef } from 'react'
import { useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'


const TitleCard = ({title,category}) => {
  const [ApiData,setApiData] = useState([]);
  const cardsRef = useRef()
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5NjMwN2ZiMjkzMjNhY2YyYjhjZTcxMDg5NTc3MWVkMiIsIm5iZiI6MTc1ODM0OTE5OC40OTcsInN1YiI6IjY4Y2U0NzhlOGJmMjM5NDNiNDc0OTE0NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xsGB-KU1VV9YR3YF72O_8pBS4FG0rf_IshIOEndnCe0'
  }
};


  const handlewheel =  (event)=>{
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
  }
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${ category ? category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));
  cardsRef.current.addEventListener('wheel',handlewheel)
  },[])
  return (
    <div className='titlecard'>
      <br />
      <h2>{title?title:"Popular on ANIMESHOW"}</h2>
      <br />
      <div className="card_list" ref={cardsRef}>
        {ApiData.map((card,index)=>{
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt=''></img>
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div> 
  )
}

export default TitleCard