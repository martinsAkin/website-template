import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";


export const CustomerRatings = ({ ratings = 0, totalStars = 5 }) => {
  return (
    <div className="star-display">
       {
        Array.from({ length: totalStars }, (_, index) =>{
         const value = index + 1;

         if (ratings >= value) {
          return <FaStar key={index} />
         } else if (ratings >= value - 0.5) {
          return <FaStarHalfAlt key={index} />
         } else {
          return <FaRegStar key={index} />
         }
       })}
    </div>
  )
}


const ReviewCard = ({ name, rating, comment }) => {
  return (
    <div className="review">
       <h4>{name}</h4>
       <CustomerRatings ratings={rating}/>
       <p>{comment}</p>
    </div>
  )
}

export default ReviewCard