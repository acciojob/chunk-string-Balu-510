function stringChop(str, size) {
  const chunkSize = Number(size);

  if (typeof str !== "string" || !Number.isInteger(chunkSize) || chunkSize <= 0) {
    return [];
  }

  const chunks = [];
  for (let i = 0; i < str.length; i += chunkSize) {
    chunks.push(str.slice(i, i + chunkSize));
  }

  return chunks;
}

// Do not change the code below
const str = prompt("Enter String.");
const size = prompt("Enter Chunk Size.");
alert(stringChop(str, size));