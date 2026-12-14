const artwork = document.getElementById('artwork');
const settingsText = sessionStorage.getItem('pixelTextProject');

if (!settingsText) {
  document.getElementById('resultTitle').textContent = 'No image found';
  document.getElementById('resultMeta').textContent = 'GO BACK AND SELECT AN IMAGE';
  artwork.textContent = '← Select an image on the first page to create artwork.';
} else {
  const settings = JSON.parse(settingsText);
  const titleMap = {ascii:'ASCII artwork', binary:'Binary artwork', blocks:'Block artwork'};
  document.getElementById('resultTitle').textContent = titleMap[settings.style] || 'Your artwork';
  document.getElementById('resultMeta').textContent = settings.style.toUpperCase() + ' / ' + settings.width + ' COLUMNS';

  const img = new Image();
  img.onload = () => {
    const width = settings.width;
    const height = Math.max(1, Math.round(width * img.height / img.width * 0.48));
    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d', {willReadFrequently:true});
    ctx.drawImage(img, 0, 0, width, height);
    const pixels = ctx.getImageData(0, 0, width, height).data;
    const chars = 'Ñ@#W$9876543210?!abc;:+=-,._ ';
    const blocks = [' ', '░', '▒', '▓', '█'];
    let output = '';
    let colorOutput = '';
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const r = pixels[i], g = pixels[i+1], b = pixels[i+2];
        let brightness = (0.299*r + 0.587*g + 0.114*b) / 255;
        if (settings.invert) brightness = 1 - brightness;
        let char;
        if (settings.style === 'binary') char = brightness > 0.5 ? '1' : '0';
        else if (settings.style === 'blocks') char = blocks[Math.min(4, Math.floor(brightness * 5))];
        else char = chars[Math.min(chars.length - 1, Math.floor((1 - brightness) * (chars.length - 1)))];
        output += char;
        if (settings.color && settings.style !== 'binary') {
          const rr = Math.round(r), gg = Math.round(g), bb = Math.round(b);
          colorOutput += `<span style="color:rgb(${rr},${gg},${bb})">${escapeHtml(char)}</span>`;
        }
      }
      output += '\n';
      if (settings.color && settings.style !== 'binary') colorOutput += '\n';
    }
    if (settings.color && settings.style !== 'binary') artwork.innerHTML = colorOutput;
    else artwork.textContent = output;
    document.getElementById('artDimensions').textContent = width + ' × ' + height + ' CHARACTERS';
    window.generatedText = output;
    window.generatedSettings = settings;
  };
  img.onerror = () => { artwork.textContent = 'Could not read this image. Please go back and choose another file.'; };
  img.src = settings.image;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
document.getElementById('downloadBtn').addEventListener('click', () => {
  if (!window.generatedText) return;
  const blob = new Blob([window.generatedText], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'pixel-text-artwork.txt'; a.click();
  URL.revokeObjectURL(url);
});
