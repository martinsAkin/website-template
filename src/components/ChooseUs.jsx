import { chooseImg1, FaGg, FaShieldAlt, FaShoppingBag } from "./Exports"
const ChooseUs = () => {
  return (
    <div className="why-choose-us">
        <div className="why-choose-us-container">
            <div className="why-text">
                <h1 className="why-h1">Why Choose Us?</h1>
                <p className="why-p">Our products are designed with you in mind, offering <br />
                    unparalleled style, durability, and comfort.</p>
                <hr className="border:solid 0.5px rgba(7, 6, 6, 0.226); margin: 2em 0;" />

                <div className="sub-div">
                    <div className="why-sub-text">
                        <h1 className="sub-h1"> <FaShoppingBag /> Stylish Design</h1>
                        <p className="sub-p">Trendsetting designs that make you stand out.</p>
                    </div>

                    <div className="why-sub-text">
                        <h1 className="sub-h1"><FaShieldAlt /> High Durability</h1>
                        <p className="sub-p">Crafted to last through all your adventures.</p>
                    </div>

                    <div className="why-sub-text">
                        <h1 className="sub-h1"><FaGg />Ultimate Comfort</h1>
                        <p className="sub-p">Feel great in our perfectly tailored pieces.</p>
                    </div>
                </div>


            </div>
            <aside className="why-img">
                <img src={chooseImg1} className="img-wh" alt="" />
            </aside>
        </div>

    </div>   
  )
}

export default ChooseUs