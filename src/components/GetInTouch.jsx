import { FaInstagram, FaLaptopCode, FaTiktok, FaWhatsapp } from "react-icons/fa"
import { FaBuilding, FaGlobe, FaMapMarker, FaPhoneSquare, getinTouchImg1 } from "./Exports"


const GetInTouch = () => {
  return (
    <div>
      <article className="Get-intouch">
            <div className="get-bg-img">
                <div className="img-laptop">
                    <img src={getinTouchImg1} alt="" />
                </div>
            </div>

            <div className="get-text">
                <div>
                    <h1 className="get-h1">Get In Touch</h1>
                </div>

                <div className="get-grid">
                    <div className="get-item">
                        <div style={{fontWeight: 600}}>
                            <FaGlobe /> Office Hours
                        </div>
                        <div className="color: #8F8F9E;">Monday-Friday</div>
                        <div className="font-size: 13px; color: #8F8F9E;">8:00 am to 5:00 pm</div>      

                    </div>

                    <div className="get-item">
                        <div style={{fontWeight: 600}}>
                            <FaMapMarker /> Our Address
                        </div>
                        <div className="color: #8F8F9E;">123 Fashion St.</div>
                        <div className="font-size: 13px; color: #8F8F9E;">New York, NY 10001, USA</div>      

                    </div>

                    <div className="get-item">
                        <div style={{fontWeight: 600}}>
                            <FaBuilding /> Office 2</div>
                        <div className="color: #8F8F9E;">456 Style Ave.</div>
                        <div className="font-size: 13px; color: #8F8F9E;">Los Angeles, CA 90001, USA</div>      

                    </div>

                    <div className="get-item">
                        <div style={{fontWeight: 600}}>
                            <FaPhoneSquare /> Get In Touch</div>
                        <div className="color: #8F8F9E;">+1-800-555-1234</div>
                        <div className="font-size: 13px; color: #8F8F9E;">+1-800-555-5678</div>      

                    </div>

                    <div className="get-item">
                        <div style={{fontWeight: 600}}>
                            <FaLaptopCode /> Our Socials
                        </div>
                        <div style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10
                        }}>
                            <FaInstagram />
                            <FaWhatsapp />
                            <FaTiktok />
                        </div>
                    </div>
                </div>
            </div>    
                
     </article>
    </div>
  )
}

export default GetInTouch