import Card from 'react-bootstrap/Card';
import product from "../Product"

const image =()=> {
    return (
         <div>
             <Card.Img variant="top" src={product.image}  />
        </div>
    )
}
export default image