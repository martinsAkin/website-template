const Items = ({ imgUrl, itemName }) => {
  return (
    <div className="main-img">
       <div className="main-img1"> 
           <img src={imgUrl}  alt="image" />
       </div>
       <div className="item-Text">{itemName}</div>
    </div>
  )
}

export default Items