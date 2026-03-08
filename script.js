document.addEventListener('DOMContentLoaded', () => {
    const imageLoader = document.getElementById('image-loader');
    const generateBtn = document.getElementById('generate-btn');
    const saveBtn = document.getElementById('save-btn');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    let currentImage = null;

    const fileNameDisplay = document.getElementById('file-name-display');

    imageLoader.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) {
            fileNameDisplay.textContent = '未上传';
            currentImage = null;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return;
        }
        fileNameDisplay.textContent = file.name;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                currentImage = img;
                // Optionally, draw the initial image on the canvas
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    });

    generateBtn.addEventListener('click', () => {
        if (!currentImage) {
            alert('请先选择一张图片！');
            return;
        }

        const subtitles = document.getElementById('subtitle-text').value.split('\n').filter(line => line.trim() !== '');
        const lineHeight = parseInt(document.getElementById('line-height').value, 10);
        const fontSize = parseInt(document.getElementById('font-size').value, 10);
        const fontColor = document.getElementById('font-color').value;
        const strokeColor = document.getElementById('stroke-color').value;

        // Redraw the original image
        canvas.width = currentImage.width;
        canvas.height = currentImage.height;
        ctx.drawImage(currentImage, 0, 0);

        // Prepare text drawing
        ctx.font = `${fontSize}px Arial`;
        ctx.fillStyle = fontColor;
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 2; // Stroke width
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const totalSubtitleHeight = subtitles.length * lineHeight;
        const startY = canvas.height - totalSubtitleHeight;

        subtitles.forEach((line, index) => {
            const y = startY + (index * lineHeight);

            // Draw background for each line
            ctx.fillStyle = 'rgba(0, 0, 0, 0.35)'; // 35% transparent black background
            ctx.fillRect(0, y, canvas.width, lineHeight);

            // Draw text (stroke and then fill)
            const textY = y + (lineHeight / 2);
            ctx.strokeText(line, canvas.width / 2, textY);
            ctx.fillStyle = fontColor; // Reset fillStyle after drawing background
            ctx.fillText(line, canvas.width / 2, textY);
        });

        // Draw watermark
        const watermarkText = document.getElementById('watermark-text').value;
        const watermarkFontSize = document.getElementById('watermark-font-size').value;
        if (watermarkText) {
            const padding = 15;
            ctx.font = `${watermarkFontSize}px Arial`;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.textAlign = 'right';
            ctx.textBaseline = 'bottom';
            ctx.fillText(watermarkText, canvas.width - padding, canvas.height - padding);
        }
    });

    saveBtn.addEventListener('click', () => {
        if (!currentImage) {
            alert('没有可保存的图片。');
            return;
        }
        const link = document.createElement('a');
        link.download = 'subtitle-image.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });

    // Visit counter logic
    const visitsDisplay = document.getElementById('visits-display');
    let visitCount = localStorage.getItem('visitCount') || 0;

    visitCount = parseInt(visitCount, 10) + 1;
    localStorage.setItem('visitCount', visitCount);

    visitsDisplay.textContent = `访问次数: ${visitCount}`;
});
