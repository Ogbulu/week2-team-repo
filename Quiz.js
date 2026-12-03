function getMonthName(idx){
    let result;
    const monthsOfTheYear = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  if (idx > 0 && idx < 13){
    result = monthsOfTheYear[idx - 1]
  }
  else {
    result = "Invalid Month"
  }
  return result;
}

module.exports = getMonthName;