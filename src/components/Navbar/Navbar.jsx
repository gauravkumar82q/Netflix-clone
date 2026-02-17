import React, { useEffect, useRef } from 'react';
import './Navbar.css';
import { logout } from '../../firebase';

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    if (!navRef.current) {
      return;
    }
    
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add('nav-dark');
      } else {
        navRef.current.classList.remove('nav-dark');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div ref={navRef} className='navbar'>
      <div className="navbar-left">
        <img src="/logo.png" alt="ANIMESHOW" />
        <ul>
          <li>Home</li>
          <li>Tv Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src="/search_icon.svg" className='icons' alt="search" />
        <p>Children</p>
        <img src="/bell_icon.svg" className='icons' alt="bell" />
        <div className="navbar-profile">
          <img src="/profile_img.png" alt="profile" className='profile' />
          <img src="/caret_icon.svg" alt="caret" />
          <div className="dropdown">
            <p onClick={() => { logout() }}>Sign Out from ANIMESHOW</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;