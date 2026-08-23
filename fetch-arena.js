const fs = require('fs');

async function main() {
  const channelSlug = "juice-tourle8eul0"; // hier deinen echten Kanal-Slug eintragen
  const res = await fetch(`https://api.are.na/v2/channels/${channelSlug}`);
  const data = await res.json();
  
  
  fs.mkdirSync('_data', { recursive: true });
  fs.writeFileSync('_data/arena.json', JSON.stringify(data, null, 2));
  console.log(`${data.contents.length} Blocks gespeichert.`);
}

main();
