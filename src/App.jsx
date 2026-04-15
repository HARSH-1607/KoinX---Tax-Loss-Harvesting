import React from 'react';
import Header from './components/Header';
import HarvestCard from './components/HarvestCard';
import HoldingsTable from './components/HoldingsTable';
import { useTaxData } from './context/TaxContext';
import './App.css';

function App() {
  const {
    holdings,
    selectedCoins,
    isLoading,
    capitalGains,
    handleSelectAll,
    handleSelectRow,
    currentData
  } = useTaxData();

  if (isLoading || !capitalGains) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Loading your portfolio...</p>
      </div>
    );
  }

  const { preData, afterData, savingsValue } = currentData;

  return (
    <div className="app-layout">
      <Header />
      
      <main className="main-content">
        <div className="header-title">
          <h1 className="vibrant-gradient-text">Tax Loss Harvesting</h1>
          <p className="subtitle">Select holdings to legally offset your capital gains and reduce your tax liability.</p>
        </div>

        <div className="cards-grid">
          <HarvestCard 
            title="Pre-Harvesting" 
            theme="dark" 
            data={preData} 
          />
          <HarvestCard 
            title="After Harvesting" 
            theme="blue" 
            data={afterData} 
            savingsAmount={savingsValue} 
          />
        </div>

        <HoldingsTable 
          holdings={holdings} 
          selectedCoins={selectedCoins}
          onSelectAll={handleSelectAll}
          onSelectRow={handleSelectRow}
        />
      </main>
    </div>
  );
}

export default App;
