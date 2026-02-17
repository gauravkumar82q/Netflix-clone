import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import TitleCards from '../../components/TitleCards/TitleCards';
import Footer from '../../components/Footer/Footer';



const Home = ({title}) => {
  return (
    <div className='home'>
      <Navbar/>
      <div className="hero">
        <img src="hero_banner.jpg" alt=""  className='banner-img'/>
        <div className="hero-caption">
          <img src="/hero_title.png" alt="" className='caption-img'/>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae voluptate, explicabo maxime aliquam reiciendis, incidunt, laborum id error exercitationem impedit quod omnis? Ea vel eveniet ex at aspernatur quae odit.
           
          </p>
          <div className="hero-btns">
            <button className='btn'><img src="play_icon.png" alt="" />Play</button>
            <button className='btn dark-btn'><img src="info_icon.png" alt="" />More Info</button> 
          </div>
          <TitleCards />
             
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={"top_rated"}/>
        <TitleCards title={"Only on ANIMESHOW"} category={"popular"}/>
        <TitleCards title={"Upcoming"} category={"upcoming"}/>
        <TitleCards title={"only for you"} category={"now_playing"}/>
      </div>
      <Footer/>
    </div>
  )
}


export default Home