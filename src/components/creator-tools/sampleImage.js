export function createSampleImageFile() {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const context = canvas.getContext('2d');
    if (!context) {
      reject(new Error('Canvas is not available in this browser.'));
      return;
    }

    const sky = context.createLinearGradient(0, 0, 0, 800);
    sky.addColorStop(0, '#FFD6A5');
    sky.addColorStop(0.55, '#FF8A5B');
    sky.addColorStop(1, '#7C3AED');
    context.fillStyle = sky;
    context.fillRect(0, 0, 1200, 800);

    context.fillStyle = 'rgba(255, 255, 255, 0.9)';
    context.beginPath();
    context.arc(900, 190, 92, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = '#2D1B4E';
    context.beginPath();
    context.moveTo(0, 650);
    context.quadraticCurveTo(260, 420, 540, 650);
    context.quadraticCurveTo(800, 470, 1200, 680);
    context.lineTo(1200, 800);
    context.lineTo(0, 800);
    context.closePath();
    context.fill();

    context.fillStyle = '#F8FAFC';
    context.font = 'bold 64px sans-serif';
    context.fillText('SAMPLE PINTEREST PHOTO', 70, 150);
    context.font = 'bold 42px sans-serif';
    context.fillStyle = '#FDE68A';
    context.fillText('1200 × 800 px', 70, 215);

    context.fillStyle = 'rgba(11, 11, 14, 0.55)';
    context.fillRect(70, 660, 500, 74);
    context.fillStyle = '#FFFFFF';
    context.font = 'bold 30px sans-serif';
    context.fillText('Use this image to test presets', 94, 708);

    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Could not create the sample image.'));
        return;
      }
      resolve(new File([blob], 'kikpin-sample-photo.png', { type: 'image/png', lastModified: Date.now() }));
    }, 'image/png');
  });
}
