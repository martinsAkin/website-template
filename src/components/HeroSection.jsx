import { bg, bg2, bg3, bg4 } from './Exports'
import Headbar from './Headbar'
import { useEffect, useState } from 'react'

const HeroSection = () => {

  const heroSlide = [bg, bg2, bg3, bg4]

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlide.length);
  }, 5000);

    return () => clearInterval(interval)
  }, [heroSlide.length])

  

  return (
    <div>
      <blockquote className="container-background">
            <div 
              className='container-img'
              style={{
                backgroundImage: `url(${heroSlide[current]})`,
              }}
            >
            </div>
        <div className="overlay">
            <Headbar />
              <div className="hero-text">
                <p className="hero-p1">Elevate Your Wardrobe</p>
                <h1 className="hero-h1">
                    Stylish Comfort Awaits
                </h1>
                    <p className="hero-p2">Discover our collection of fashionable clothes and bags that blend style and comfort <br />
                     seamlessly. Step into a world of elegance with EED WEB DESIGN WEBSITE.
                    </p>

                <div className="hero-btn-container">
                    <button className="hero-btn shopNow-btn">Shop Now</button>
                    <button className="hero-btn contact-btn"> Contact Us</button>
                </div>
              </div>
        </div>
    </blockquote>
    </div>
  )
}

export default HeroSection