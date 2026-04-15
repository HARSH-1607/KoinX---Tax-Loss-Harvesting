import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchHoldings, fetchCapitalGains } from '../api';

const TaxContext = createContext(null);

export const TaxProvider = ({ children }) => {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [selectedCoins, setSelectedCoins] = useState(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [holdingsRes, gainsRes] = await Promise.all([
          fetchHoldings(),
          fetchCapitalGains()
        ]);
        setHoldings(holdingsRes);
        setCapitalGains(gainsRes.capitalGains);
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, []);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedCoins(new Set(holdings.map(h => h.coin)));
    } else {
      setSelectedCoins(new Set());
    }
  };

  const handleSelectRow = (coin) => {
    const newSelected = new Set(selectedCoins);
    if (newSelected.has(coin)) {
      newSelected.delete(coin);
    } else {
      newSelected.add(coin);
    }
    setSelectedCoins(newSelected);
  };

  // We expose some derived formulas alongside state 
  const getDerivedData = () => {
    if (!capitalGains) return null;

    const preData = capitalGains;
    const preNetSTCG = preData.stcg.profits - preData.stcg.losses;
    const preNetLTCG = preData.ltcg.profits - preData.ltcg.losses;
    const preRealisedGains = preNetSTCG + preNetLTCG;

    let afterSTCG = { ...preData.stcg };
    let afterLTCG = { ...preData.ltcg };

    selectedCoins.forEach(coinId => {
      const asset = holdings.find(h => h.coin === coinId);
      if (asset) {
        if (asset.stcg.gain > 0) afterSTCG.profits += asset.stcg.gain;
        else afterSTCG.losses += Math.abs(asset.stcg.gain);

        if (asset.ltcg.gain > 0) afterLTCG.profits += asset.ltcg.gain;
        else afterLTCG.losses += Math.abs(asset.ltcg.gain);
      }
    });

    const afterData = { stcg: afterSTCG, ltcg: afterLTCG };
    const afterNetSTCG = afterData.stcg.profits - afterData.stcg.losses;
    const afterNetLTCG = afterData.ltcg.profits - afterData.ltcg.losses;
    const afterRealisedGains = afterNetSTCG + afterNetLTCG;

    let savingsValue = 0;
    if (preRealisedGains > afterRealisedGains) {
      savingsValue = (preRealisedGains - afterRealisedGains) * 0.30;
    }

    return { preData, afterData, savingsValue };
  };

  const currentData = getDerivedData();

  return (
    <TaxContext.Provider value={{
      holdings,
      selectedCoins,
      isLoading,
      capitalGains,
      handleSelectAll,
      handleSelectRow,
      currentData
    }}>
      {children}
    </TaxContext.Provider>
  );
};

export const useTaxData = () => {
  const context = useContext(TaxContext);
  if (!context) {
    throw new Error('useTaxData must be used within a TaxProvider');
  }
  return context;
};
