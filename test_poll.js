const fs = require('fs');

async function main() {
  const prompt = encodeURIComponent("A cat tattoo");
  const url = `https://image.pollinations.ai/prompt/${prompt}?width=1200&height=675&nologo=true`;
  
  console.log("Fetching from:", url);
  const res = await fetch(url);
  console.log("Status:", res.status);
  if (res.ok) {
    const buffer = await res.arrayBuffer();
    fs.writeFileSync('test_cat.jpg', Buffer.from(buffer));
    console.log("Saved test_cat.jpg, size:", buffer.byteLength);
  } else {
    console.error("Failed to fetch image");
  }
}

main().catch(console.error);