import './App.css';
import'./style.css';

import Name from './Components/Name';
import Price from './Components/Price';
import Image from './Components/Image';
import Description from './Components/Description';

import Card from 'react-bootstrap/Card';


function App() {
  var name  = "Aziz"
   return (
    <div className='card'>
       
    <Card style={{ width: '18rem' }}>
      <Image/>
      <Card.Body>
        <Name/>
        <Description/>
        <Price/>
      </Card.Body>
    </Card>

    {
      name === "" ? <h2>Hello there</h2> : <h2>Hello {name}</h2>
    }
    
    
    

            
      
    </div>
    
    
  );
  
}

export default App;
