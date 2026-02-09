export const daysLeft = (deadline) => {
  const difference = new Date(deadline).getTime() - Date.now();
  const remainingDays = difference / (1000 * 3600 * 24);

  return remainingDays.toFixed(0);
};

export const calculateBarPercentage = (goal, raisedAmount) => {
  const percentage = Math.round((raisedAmount * 100) / goal);

  return percentage;
};

export const checkIfImage = (url, callback) => {
  const img = new Image();
  img.src = url;

  if (img.complete) callback(true);

  img.onload = () => callback(true);
  img.onerror = () => callback(false);
};

export const formatEther = (amount) => {
  // Convertir en nombre et formater avec maximum 4 décimales
  const num = parseFloat(amount);

  if (isNaN(num)) return '0';

  // Si le nombre est très petit (< 0.0001), afficher avec notation scientifique
  if (num > 0 && num < 0.0001) {
    return num.toExponential(2);
  }

  // Sinon, afficher avec maximum 4 décimales, en supprimant les zéros inutiles
  return num.toFixed(4).replace(/\.?0+$/, '');
};