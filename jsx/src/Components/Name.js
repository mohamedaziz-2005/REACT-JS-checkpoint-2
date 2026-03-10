import product from "../Product"
import Card from 'react-bootstrap/Card';

const name =()=> {
    return (
        <div>
           <Card.Title>{product.name}</Card.Title>

        </div>
    )
}
export default name