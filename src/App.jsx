import React from 'react';
import Header from './components/Header';
import Treanding from './components/Treanding';
import Card from './components/Card';
import Dropdown from './components/Dropdown';

const App = () => {
  return (
    <div className='bg-black h-screen w-full'>
      <Header />
      <Treanding />
      <Card />
      <Dropdown />
    </div>
  );
}

export default App;
