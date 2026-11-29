import { createRoot } from 'react-dom/client'

function Car({year, color, brand, model, ...rest}) {
  return (
    <h2>My {year} {color} {brand} {model} is not for sale!</h2>
  );
}

createRoot(document.getElementById('root')).render(
  <Car brand="Ford" model="Mustang" color="dark gray" year={1969} />
);