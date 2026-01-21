import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import './styles/common.css';
import Homepage from './comps/homepage';
import Bank1 from './comps/bank/bank1';
import Bank2 from './comps/bank/bank2';
import Bank3 from './comps/bank/bank3';
import Withdraw1 from './comps/bank/bank-wc-1';
import Withdraw2 from './comps/bank/bank-wc-2';
import Withdraw3 from './comps/bank/bank-wc-3';
import Food1 from './comps/order-food/food1';
import Food2 from './comps/order-food/food2';
import Food3 from './comps/order-food/food3';
import Food5 from './comps/order-food/food5';
import Food6 from './comps/order-food/food6';
import Hotel1 from './comps/hotel/hotel1';
import Hotel2 from './comps/hotel/hotel2';
import Hotel3 from './comps/hotel/hotel3';
import Hotel4 from './comps/hotel/hotel4';
import Hotel5 from './comps/hotel/hotel5';
import Hotel6 from './comps/hotel/hotel6';
import Hotel7 from './comps/hotel/hotel7';
import Hotel8 from './comps/hotel/hotel8';
import Hotel9 from './comps/hotel/hotel9';
import Flight1 from './comps/flight/flight1';
import Flight2 from './comps/flight/flight2';
import Flight3 from './comps/flight/flight3';
import Flight4 from './comps/flight/flight4';
import Flight5 from './comps/flight/flight5';

function App() {
  return (
    <Router>
      <Routes>
      <Route path="/" element={<Homepage />} />
        <Route path="/bank-atm-1" element={<Bank1 />} />
        <Route path="/bank-atm-2" element={<Bank2 />} />
        <Route path="/bank-atm-3" element={<Bank3 />} />
        <Route path="/bank-withdraw-cash-1" element={<Withdraw1 />} />
        <Route path="/bank-withdraw-cash-2" element={<Withdraw2 />} />
        <Route path="/bank-withdraw-cash-3" element={<Withdraw3 />} />
        <Route path="/order-food-1" element={<Food1 />} />
        <Route path="/order-food-2" element={<Food2 />} />
        <Route path="/order-food-3" element={<Food3 />} />
        <Route path="/order-food-5" element={<Food5 />} />
        <Route path="/order-food-6" element={<Food6 />} />
        <Route path="/hotel-1" element={<Hotel1 />} />
        <Route path="/hotel-2" element={<Hotel2 />} />
        <Route path="/hotel-3" element={<Hotel3 />} />
        <Route path="/hotel-4" element={<Hotel4 />} />
        <Route path="/hotel-5" element={<Hotel5 />} />
        <Route path="/hotel-6" element={<Hotel6 />} />
        <Route path="/hotel-7" element={<Hotel7 />} />
        <Route path="/hotel-8" element={<Hotel8 />} />
        <Route path="/hotel-9" element={<Hotel9 />} />
        <Route path="/flight-1" element={<Flight1 />} />
        <Route path="/flight-2" element={<Flight2 />} />
        <Route path="/flight-3" element={<Flight3 />} />
        <Route path="/flight-4" element={<Flight4 />} />
        <Route path="/flight-5" element={<Flight5 />} />
      </Routes>
    </Router>
  );
}

export default App;
