import React from 'react';
import classNames from 'classnames';
import { formatCurrency } from '../utils/formatters';
import './HarvestCard.css';

const HarvestCard = ({ title, theme, data, savingsAmount = 0 }) => {
  const { stcg, ltcg } = data;
  
  const netStcg = stcg.profits - stcg.losses;
  const netLtcg = ltcg.profits - ltcg.losses;
  const realisedGains = netStcg + netLtcg;
  
  const isDark = theme === 'dark';
  
  return (
    <div className={classNames('harvest-card fade-in', theme)}>
      <div className="card-header">
        <h2 className="card-title">{title}</h2>
      </div>
      
      <div className="card-body">
        <div className="card-row divider">
          <div className="metric">
            <span className="metric-label">Short-Term Capital Gains</span>
            <span className="metric-value">{formatCurrency(netStcg)}</span>
          </div>
          <div className="sub-metrics">
            <div className="sub-metric">
              <span className="sub-label">Profits</span>
              <span className={classNames('profit-text', { 'dark': isDark })}>{formatCurrency(stcg.profits)}</span>
            </div>
            <div className="sub-metric">
              <span className="sub-label">Losses</span>
              <span className={classNames('loss-text', { 'dark': isDark })}>{formatCurrency(stcg.losses)}</span>
            </div>
          </div>
        </div>

        <div className="card-row divider">
          <div className="metric">
            <span className="metric-label">Long-Term Capital Gains</span>
            <span className="metric-value">{formatCurrency(netLtcg)}</span>
          </div>
          <div className="sub-metrics">
            <div className="sub-metric">
              <span className="sub-label">Profits</span>
              <span className={classNames('profit-text', { 'dark': isDark })}>{formatCurrency(ltcg.profits)}</span>
            </div>
            <div className="sub-metric">
              <span className="sub-label">Losses</span>
              <span className={classNames('loss-text', { 'dark': isDark })}>{formatCurrency(ltcg.losses)}</span>
            </div>
          </div>
        </div>

        <div className="card-footer">
          <div className="metric highlight">
            <span className="metric-label">Realised Capital Gains</span>
            <span className="metric-value">{formatCurrency(realisedGains)}</span>
          </div>
          {savingsAmount > 0 && theme === 'blue' && (
            <div className="savings-badge fade-in">
              You're going to save {formatCurrency(savingsAmount)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HarvestCard;
