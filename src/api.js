import { holdingsData, capitalGainsData } from './mockData';

export const fetchHoldings = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(holdingsData);
        }, 800); // simulate network delay
    });
};

export const fetchCapitalGains = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(capitalGainsData);
        }, 600); // simulate network delay
    });
};
