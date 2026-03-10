import Button from 'react-bootstrap/Button';
import product from "../Product"

const price =()=> {
    return (
         <div>
            <Button variant="primary">{product.price}</Button>
        </div>
    )
}
export default price