/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Fleet from './pages/Fleet';
import Pilgrimage from './pages/Pilgrimage';
import AirAmbulance from './pages/AirAmbulance';
import Contact from './pages/Contact';
import Book from './pages/Book';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="fleet" element={<Fleet />} />
          <Route path="pilgrimage" element={<Pilgrimage />} />
          <Route path="air-ambulance" element={<AirAmbulance />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book" element={<Book />} />
        </Route>
      </Routes>
    </Router>
  );
}
