function drawGrid(ctx, gridSize, cellSize, lines, grid, currentLine, colors, colorIndex) {
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;

    // Dark background
    ctx.fillStyle = '#0d0d1a';
    ctx.fillRect(0, 0, w, h);

    // Subtle grid lines
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(100, 120, 200, 0.2)';
    for (let i = 0; i <= gridSize; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, h);
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(w, i * cellSize);
        ctx.stroke();
    }

    // Draw completed lines with glow
    lines.forEach(line => {
        _drawPath(ctx, line.path, line.color, cellSize, true);
    });

    // Draw current in-progress line
    if (currentLine.length > 1) {
        _drawPath(ctx, currentLine, colors[colorIndex], cellSize, false);
    }

    // Draw number circles on top
    grid.forEach((row, r) => {
        row.forEach((cell, c) => {
            if (cell !== null) {
                const colorForNumber = colors[(cell - 1) % colors.length];
                const cx = c * cellSize + cellSize / 2;
                const cy = r * cellSize + cellSize / 2;
                const radius = cellSize * 0.32;

                // Glow
                ctx.shadowColor = colorForNumber;
                ctx.shadowBlur = 14;

                // Filled circle
                ctx.beginPath();
                ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                ctx.fillStyle = colorForNumber;
                ctx.fill();

                // Inner highlight ring
                ctx.beginPath();
                ctx.arc(cx, cy, radius * 0.78, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(255,255,255,0.35)';
                ctx.lineWidth = 1.5;
                ctx.stroke();

                ctx.shadowBlur = 0;

                // Number text
                ctx.fillStyle = '#fff';
                ctx.font = `bold ${cellSize * 0.38}px Orbitron, Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(cell, cx, cy);
            }
        });
    });
}

function _drawPath(ctx, path, color, cellSize, withGlow) {
    if (path.length < 2) return;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = cellSize * 0.38;

    if (withGlow) {
        // Outer glow pass
        ctx.strokeStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 18;
        ctx.globalAlpha = 0.5;
        _strokePath(ctx, path, cellSize);
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
    }

    // Main line
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = withGlow ? 6 : 0;
    _strokePath(ctx, path, cellSize);
    ctx.shadowBlur = 0;
}

function _strokePath(ctx, path, cellSize) {
    ctx.beginPath();
    path.forEach((point, index) => {
        const x = point.col * cellSize + cellSize / 2;
        const y = point.row * cellSize + cellSize / 2;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
}

function getCellCoordinates(touch, cellSize, ctx) {
    const rect = ctx.canvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    const row = Math.floor(y / cellSize);
    const col = Math.floor(x / cellSize);
    return { row, col };
}
