import React, { useState } from 'react';
import { formatCurrency, formatCrypto } from '../utils/formatters';
import './HoldingsTable.css';

const HoldingsTable = ({ holdings, selectedCoins, onSelectAll, onSelectRow }) => {
  const [isShowingAll, setIsShowingAll] = useState(false);

  const isAllSelected = holdings.length > 0 && selectedCoins.size === holdings.length;
  const isIndeterminate = selectedCoins.size > 0 && selectedCoins.size < holdings.length;

  const visibleHoldings = isShowingAll ? holdings : holdings.slice(0, 5);

  return (
    <div className="table-wrapper">
      <div className="table-container fade-in">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="checkbox-cell">
                <input 
                  type="checkbox" 
                  checked={isAllSelected}
                  ref={input => {
                    if (input) input.indeterminate = isIndeterminate;
                  }}
                  onChange={onSelectAll}
                  className="custom-checkbox"
                />
              </th>
              <th>Asset</th>
              <th>Holdings<br/>Avg Buy Price</th>
              <th>Current Price</th>
              <th>Short-Term Gain</th>
              <th>Long-Term Gain</th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((asset) => {
              const isSelected = selectedCoins.has(asset.coin);
              
              return (
                <tr 
                  key={asset.coin} 
                  className={isSelected ? 'selected-row' : ''}
                >
                  <td className="checkbox-cell">
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => onSelectRow(asset.coin)}
                      className="custom-checkbox"
                    />
                  </td>
                  <td>
                    <div className="asset-info">
                      <img src={asset.logo} alt={asset.coinName} className="asset-logo" />
                      <div className="asset-names">
                        <span className="asset-coiname">{asset.coinName}</span>
                        <span className="asset-symbol">{asset.coin}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="holding-info">
                      <span className="holding-amount">{formatCrypto(asset.totalHolding)} {asset.coin}</span>
                      <span className="holding-price">{formatCurrency(asset.averageBuyPrice)}</span>
                    </div>
                  </td>
                  <td>
                    <span className="current-price">{formatCurrency(asset.currentPrice)}</span>
                  </td>
                  <td>
                    <div className="gain-info">
                      <span className={asset.stcg.gain >= 0 ? 'profit-text' : 'loss-text'}>
                        {asset.stcg.gain > 0 ? '+' : ''}{formatCurrency(asset.stcg.gain)}
                      </span>
                      <span className="gain-balance">{formatCrypto(asset.stcg.balance)} {asset.coin}</span>
                    </div>
                  </td>
                  <td>
                    <div className="gain-info">
                      <span className={asset.ltcg.gain >= 0 ? 'profit-text' : 'loss-text'}>
                        {asset.ltcg.gain > 0 ? '+' : ''}{formatCurrency(asset.ltcg.gain)}
                      </span>
                      <span className="gain-balance">{formatCrypto(asset.ltcg.balance)} {asset.coin}</span>
                    </div>
                  </td>
                  <td>
                    <span className={isSelected ? 'sell-amount active' : 'sell-amount'}>
                      {isSelected ? `${formatCrypto(asset.totalHolding)} ${asset.coin}` : '-'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {!isShowingAll && holdings.length > 5 && (
        <div className="view-all-container">
          <button className="view-all-btn" onClick={() => setIsShowingAll(true)}>
            View All Assets ({holdings.length - 5} more)
          </button>
        </div>
      )}
    </div>
  );
};

export default HoldingsTable;
