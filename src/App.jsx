import React from 'react'
import './App.css'
import PassatImage from './images/passat.jpg'
import SkodaImage from './images/skoda.jpg'
import SuzukiImage from './images/suzukivitara.jpg'
import BmwImage from './images/m4.jpg'
const App = () => {
const cars = [
  {
    id: 1,
    name: 'Volkswagen Passat',
    image: PassatImage,
    description: 'The Volkswagen Passat is a mid-size car produced by the German automaker Volkswagen since 1973. Known for its spacious interior, advanced technology, and comfortable ride, the Passat has been a popular choice among families and professionals alike.',
  },
  {
    id: 2,
    name: 'Škoda Octavia',
    image: SkodaImage,
    description: 'The Škoda Octavia is a compact car produced by the Czech automaker Škoda Auto since 1996. Renowned for its practicality, reliability, and value for money, the Octavia offers a spacious interior and a range of efficient engines, making it a favorite among budget-conscious buyers.',
  },
  {
    id: 3,
    name: 'Suzuki Vitara',
    image: SuzukiImage,
    description: 'The Suzuki Vitara is a compact SUV produced by the Japanese automaker Suzuki since 1988. Known for its rugged design, off-road capabilities, and fuel efficiency, the Vitara has gained popularity among adventure enthusiasts and urban drivers alike.',
  },
  {
    id: 4,
    name: 'Bmw M4',
    image: BmwImage,
    description: 'shum i shpejte dhe i bukur',
  },
]



  return (
    <div>
<div className="container">
  <h1 className="title">Veturat me te mira per offroad</h1>
  <div className="car-list">
    {cars.map((car) => (
      <div key={car.id} className="car-card">
        <img src={car.image} alt={car.name} className="car-image" />
        <h2 className="car-name">{car.name}</h2>
        <p className="car-description">{car.description}</p>
      </div>
    ))}
  </div>
</div>

    </div>
  )
}

export default App
