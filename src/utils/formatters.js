export const formatCurrency = (value) => {
    if (value === null || value === undefined) return "₹0.00";
    
    // Check if the value is extremely small but non-zero, avoiding floating point issues
    if (Math.abs(value) > 0 && Math.abs(value) < 0.01) {
        return value < 0 ? `-₹${Math.abs(value).toExponential(2)}` : `₹${value.toExponential(2)}`;
    }

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
};

export const formatCrypto = (value) => {
    if (value === null || value === undefined) return "0";
    
    // Ensure we don't return scientific notation for small numbers if we want to show full decimals,
    // but for UI sake, let's limit it to 6 decimals max.
    const formatter = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 6
    });
    return formatter.format(value);
};
