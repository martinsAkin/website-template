import ReviewCard from './CustomerRatings'
import { branchedImg1, branchedImg2, branchedImg3, FaArrowRight, itemImg1, itemImg2, itemImg3, itemImg4, itemImg5, itemImg6, itemImg7, itemImg8, itemImg9 } from './Exports'
import Items from './Items'

const MainSection = () => {

 const reviews = [
  {
   name: "Bruce Nolan",
   rating: 5,
   comment: "This is so lovely, you have earned a new customer."
  },
  {
   name: "Adam Smith",
   rating: 4.5,
   comment: "Very solid product, exceeded expectations."
  },
  {
   name: "Sarah Coover",
   rating: 4,
   comment: "This is beautiful, what more do you have hiding, lol!."
  },
  {
   name: "Chris Hemsworth",
   rating: 5,
   comment: "The designs are so unique and stylish. I always get compliments!"
  },
  {
   name: "Bruce Nolan",
   rating: 5,
   comment: "This is so lovely, you have earned a new customer."
  },
  {
   name: "Adam Smith",
   rating: 4.5,
   comment: "Very solid product, exceeded expectations."
  },
  {
   name: "Sarah Coover",
   rating: 4,
   comment: "This is beautiful, what more do you have hiding, lol!."
  },
  {
   name: "Chris Hemsworth",
   rating: 5,
   comment: "The designs are so unique and stylish. I always get compliments!"
  },
  {
   name: "Bruce Nolan",
   rating: 5,
   comment: "This is so lovely, you have earned a new customer."
  },
  {
   name: "Adam Smith",
   rating: 4.5,
   comment: "Very solid product, exceeded expectations."
  },
  {
   name: "Sarah Coover",
   rating: 4,
   comment: "This is beautiful, what more do you have hiding, lol!."
  },
  {
   name: "Chris Hemsworth",
   rating: 5,
   comment: "The designs are so unique and stylish. I always get compliments!"
  }
 ]


  return (
    <main className="our-collection">
        <div className="main-container">
            <div className="main-text">
                <h1 className="main-h1">Our Collection</h1>
                <p className="main-p">Explore our gallery of stylish clothes and bags.</p>
            </div>

            <code className="slide-section">
                <Items 
                 imgUrl={itemImg1}
                 itemName="Elegant Dress"
                />
                <Items 
                 imgUrl={itemImg2}
                 itemName="Chic Handbag"
                />
                <Items 
                 imgUrl={itemImg3}
                 itemName="Trendy Sneakers"
                />
                <Items 
                 imgUrl={itemImg4}
                 itemName="Stylish Accessories"
                />
                <Items 
                 imgUrl={itemImg5}
                 itemName="Warm Jacket"
                />
                <Items 
                 imgUrl={itemImg6}
                 itemName="Fashionable Hat"
                />
                <Items 
                 imgUrl={itemImg7}
                 itemName="Sharp Suit"
                />
                <Items 
                 imgUrl={itemImg8}
                 itemName="Elegant Watch"
                />
                <Items 
                 imgUrl={itemImg9}
                 itemName="Cool Sunglasses"
                />

            </code>

            <section className="customer-review">
                <div className="customer-container">
                    <h1 className="customer-h1">Customer Reviews</h1>
                </div>

                 <div className='customer-reviews'>
                  {
                   reviews.map((reviews, index) => (
                    <ReviewCard key={index} {...reviews} />
                   ))
                  }
                 </div>

                <div className="join-coll">
                   <div className="join-text">
                        <h1 className="join-h1">Join Our Fashion Community</h1>

                        <p className="join-p1">Stay updated with our latest collections and exclusive offers.</p>

                        <p className="join-p2">Sign up now and get early access to new arrivals and special offers.</p>

                        <button className="join-btn">Sign Up <FaArrowRight /> </button>
                   </div>

                   <div className="join-img"></div>

                </div>

                <figure className="image-fig">
                    <div className="img-fig1">
                        <img src={branchedImg1} alt="" />
                    </div>
                    <div className="img-fig2">
                        <img src={branchedImg2} alt="" />
                    </div>
                    <div className="img-fig3">
                        <img src={branchedImg3} alt="" />
                    </div>
                </figure>
            </section>          
    
        </div>
    </main>
  )
}

export default MainSection