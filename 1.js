function checkFancy(quote) {
  const words = quote.toLowerCase().split(/\s+/);
  return words.includes("not") ? "Real Fancy" : "Regularly Fancy";
}

console.log(checkFancy("These quotes are not fancy"));           
console.log(checkFancy("When you think positive, good things happen")); 