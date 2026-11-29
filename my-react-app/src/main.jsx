import { createRoot } from 'react-dom/client'

function Car({color, brand, ...rest}) {
  return (
    <h2>My {color} {brand} {model} is not for sale!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="dark gray" year={1969} />
);