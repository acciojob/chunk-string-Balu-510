function stringChop(str, size) {
  if (str === null || typeof str !== "string") {
    return [];
  }

  const chunkSize = Number(size);
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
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