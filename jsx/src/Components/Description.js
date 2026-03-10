import Card from 'react-bootstrap/Card';
import product from "../Product"

const description =()=> {
    return (
         <div>
            <Card.Text>{product.description}</Card.Text>
        </div>
    )
}
export default description