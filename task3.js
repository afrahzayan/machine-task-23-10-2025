function mostSoldItem(items) {
  let maxSold = 0;
  let mostSold = "";
  for (let item in items) {
    if (items[item] > maxSold) {
      maxSold = items[item];
      mostSold = item;
    }
  }
  return mostSold;
}

console.log(mostSoldItem({ phones: 300, laptops: 450, tablets: 250, watches: 100 }));
console.log(mostSoldItem( {shoes: 120, shirts: 90, pants: 150, hats: 75} ));
console.log(mostSoldItem( {pens: 500, pencils: 499, erasers: 300}));