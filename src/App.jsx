import React from 'react';
import Header from './components/Header';
import Treanding from './components/Treanding';
import Card from './components/Card';
import Dropdown from './components/Dropdown';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className='bg-black h-screen w-full'>
      <Header />
      <Treanding />
      <Card />
      <Dropdown />
      <Footer />
    </div>
  );
}

export default App;
