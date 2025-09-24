// Hàm giải phương trình bậc 2
function solveEquation() {
    // Lấy giá trị từ input
    const a = parseFloat(document.getElementById('a').value);
    const b = parseFloat(document.getElementById('b').value);
    const c = parseFloat(document.getElementById('c').value);
    
    const equationDiv = document.getElementById('equation');
    const resultDiv = document.getElementById('result');
    const stepsDiv = document.getElementById('steps');
    
    // Reset classes
    resultDiv.className = 'result-display fade-in';
    
    // Kiểm tra input
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        showError('Vui lòng nhập đầy đủ các hệ số a, b, c!');
        return;
    }
    
    // Hiển thị phương trình
    displayEquation(a, b, c);
    
    // Kiểm tra a = 0
    if (a === 0) {
        solveLinearEquation(b, c);
        return;
    }
    
    // Giải phương trình bậc 2
    solveQuadraticEquation(a, b, c);
    
    // Hiển thị biểu đồ
    drawChart(a, b, c);
}

// Hiển thị phương trình
function displayEquation(a, b, c) {
    const equationDiv = document.getElementById('equation');
    let equation = '';
    
    // Hệ số a
    if (a === 1) {
        equation = 'x²';
    } else if (a === -1) {
        equation = '-x²';
    } else {
        equation = `${a}x²`;
    }
    
    // Hệ số b
    if (b > 0) {
        if (b === 1) {
            equation += ' + x';
        } else {
            equation += ` + ${b}x`;
        }
    } else if (b < 0) {
        if (b === -1) {
            equation += ' - x';
        } else {
            equation += ` - ${Math.abs(b)}x`;
        }
    }
    
    // Hệ số c
    if (c > 0) {
        equation += ` + ${c}`;
    } else if (c < 0) {
        equation += ` - ${Math.abs(c)}`;
    }
    
    equation += ' = 0';
    equationDiv.innerHTML = equation;
}

// Giải phương trình bậc nhất khi a = 0
function solveLinearEquation(b, c) {
    const resultDiv = document.getElementById('result');
    const stepsDiv = document.getElementById('steps');
    
    if (b === 0) {
        if (c === 0) {
            resultDiv.innerHTML = '<span class="info">Phương trình có vô số nghiệm</span>';
            stepsDiv.innerHTML = `
                <strong>Phân tích:</strong><br>
                • Khi a = 0, b = 0, c = 0: 0 = 0<br>
                • Đây là một đẳng thức luôn đúng<br>
                • Phương trình có vô số nghiệm
            `;
        } else {
            resultDiv.innerHTML = '<span class="error">Phương trình vô nghiệm</span>';
            stepsDiv.innerHTML = `
                <strong>Phân tích:</strong><br>
                • Khi a = 0, b = 0: ${c} = 0<br>
                • Đây là một mâu thuẫn (${c} ≠ 0)<br>
                • Phương trình vô nghiệm
            `;
        }
    } else {
        const x = -c / b;
        resultDiv.innerHTML = `<span class="success">x = ${formatNumber(x)}</span>`;
        stepsDiv.innerHTML = `
            <strong>Giải phương trình bậc nhất:</strong><br>
            • ${b}x + ${c} = 0<br>
            • ${b}x = ${-c}<br>
            • x = ${-c} ÷ ${b} = ${formatNumber(x)}
        `;
    }
}

// Giải phương trình bậc 2
function solveQuadraticEquation(a, b, c) {
    const resultDiv = document.getElementById('result');
    const stepsDiv = document.getElementById('steps');
    
    // Tính delta
    const delta = b * b - 4 * a * c;
    
    let steps = `
        <strong>Các bước giải:</strong><br>
        • Phương trình: ${a}x² ${b >= 0 ? '+' : ''}${b}x ${c >= 0 ? '+' : ''}${c} = 0<br>
        • Hệ số: a = ${a}, b = ${b}, c = ${c}<br>
        • Tính Δ = b² - 4ac = ${b}² - 4(${a})(${c})<br>
        • Δ = ${b * b} - ${4 * a * c} = ${delta}<br><br>
    `;
    
    if (delta < 0) {
        resultDiv.innerHTML = '<span class="error">Phương trình vô nghiệm thực</span>';
        steps += `
            <strong>Kết luận:</strong><br>
            • Vì Δ = ${delta} < 0<br>
            • Phương trình vô nghiệm trong tập số thực
        `;
    } else if (delta === 0) {
        const x = -b / (2 * a);
        resultDiv.innerHTML = `<span class="warning">Phương trình có nghiệm kép: x = ${formatNumber(x)}</span>`;
        steps += `
            <strong>Kết luận:</strong><br>
            • Vì Δ = 0<br>
            • Phương trình có nghiệm kép<br>
            • x = -b/(2a) = ${-b}/(2×${a}) = ${formatNumber(x)}
        `;
    } else {
        const sqrtDelta = Math.sqrt(delta);
        const x1 = (-b + sqrtDelta) / (2 * a);
        const x2 = (-b - sqrtDelta) / (2 * a);
        
        resultDiv.innerHTML = `
            <span class="success">Phương trình có 2 nghiệm phân biệt:</span><br>
            x₁ = ${formatNumber(x1)}<br>
            x₂ = ${formatNumber(x2)}
        `;
        
        steps += `
            <strong>Kết luận:</strong><br>
            • Vì Δ = ${delta} > 0<br>
            • Phương trình có 2 nghiệm phân biệt<br>
            • √Δ = √${delta} = ${formatNumber(sqrtDelta)}<br>
            • x₁ = (-b + √Δ)/(2a) = (${-b} + ${formatNumber(sqrtDelta)})/(2×${a}) = ${formatNumber(x1)}<br>
            • x₂ = (-b - √Δ)/(2a) = (${-b} - ${formatNumber(sqrtDelta)})/(2×${a}) = ${formatNumber(x2)}
        `;
        
        // Thêm thông tin về tổng và tích nghiệm
        const sum = x1 + x2;
        const product = x1 * x2;
        steps += `<br>
            <strong>Kiểm tra theo định lý Viète:</strong><br>
            • Tổng nghiệm: x₁ + x₂ = ${formatNumber(sum)} = ${formatNumber(-b/a)} = -b/a ✓<br>
            • Tích nghiệm: x₁ × x₂ = ${formatNumber(product)} = ${formatNumber(c/a)} = c/a ✓
        `;
    }
    
    stepsDiv.innerHTML = steps;
}

// Format số để hiển thị đẹp
function formatNumber(num) {
    if (Number.isInteger(num)) {
        return num.toString();
    }
    
    // Làm tròn đến 6 chữ số thập phân
    const rounded = Math.round(num * 1000000) / 1000000;
    
    // Kiểm tra xem có phải là phân số đơn giản không
    const fraction = decimalToFraction(rounded);
    if (fraction && fraction !== rounded.toString()) {
        return `${rounded.toFixed(4)} (≈ ${fraction})`;
    }
    
    return rounded.toFixed(4).replace(/\.?0+$/, '');
}

// Chuyển số thập phân thành phân số (cho các phân số đơn giản)
function decimalToFraction(decimal) {
    const tolerance = 1.0E-6;
    let h1 = 1, h2 = 0, k1 = 0, k2 = 1;
    let b = decimal;
    
    do {
        const a = Math.floor(b);
        let aux = h1;
        h1 = a * h1 + h2;
        h2 = aux;
        aux = k1;
        k1 = a * k1 + k2;
        k2 = aux;
        b = 1 / (b - a);
    } while (Math.abs(decimal - h1 / k1) > decimal * tolerance);
    
    if (k1 <= 100 && h1 <= 100) { // Chỉ hiển thị phân số đơn giản
        if (k1 === 1) return h1.toString();
        return `${h1}/${k1}`;
    }
    return null;
}

// Hiển thị lỗi
function showError(message) {
    const equationDiv = document.getElementById('equation');
    const resultDiv = document.getElementById('result');
    const stepsDiv = document.getElementById('steps');
    
    equationDiv.innerHTML = '';
    resultDiv.innerHTML = `<span class="error">${message}</span>`;
    stepsDiv.innerHTML = '';
    resultDiv.className = 'result-display fade-in';
}

// Xóa tất cả
function clearAll() {
    document.getElementById('a').value = '';
    document.getElementById('b').value = '';
    document.getElementById('c').value = '';
    document.getElementById('equation').innerHTML = '';
    document.getElementById('result').innerHTML = '';
    document.getElementById('steps').innerHTML = '';
    
    // Focus vào input đầu tiên
    document.getElementById('a').focus();
    
    // Ẩn biểu đồ
    document.getElementById('chartSection').style.display = 'none';
}

// Xử lý Enter key
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="number"]');
    
    inputs.forEach((input, index) => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                if (index < inputs.length - 1) {
                    inputs[index + 1].focus();
                } else {
                    solveEquation();
                }
            }
        });
    });
    
    // Auto focus vào input đầu tiên
    document.getElementById('a').focus();
});

// Thêm hiệu ứng khi nhập số
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="number"]');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Xóa kết quả cũ khi người dùng thay đổi input
            const resultDiv = document.getElementById('result');
            if (resultDiv.innerHTML) {
                resultDiv.style.opacity = '0.5';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// === CHART FUNCTIONS ===

let chartScale = 20; // Tỷ lệ: 1 đơn vị = 20 pixel
let chartOffsetX = 0;
let chartOffsetY = 0;

// Vẽ biểu đồ parabol
function drawChart(a, b, c) {
    if (a === 0) return; // Không vẽ biểu đồ cho phương trình bậc nhất
    
    const canvas = document.getElementById('chartCanvas');
    const ctx = canvas.getContext('2d');
    const chartSection = document.getElementById('chartSection');
    
    // Hiển thị phần biểu đồ
    chartSection.style.display = 'block';
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Thiết lập tọa độ gốc ở giữa canvas
    const centerX = canvas.width / 2 + chartOffsetX;
    const centerY = canvas.height / 2 + chartOffsetY;
    
    // Vẽ lưới
    drawGrid(ctx, canvas, centerX, centerY);
    
    // Vẽ trục tọa độ
    drawAxes(ctx, canvas, centerX, centerY);
    
    // Vẽ parabol
    drawParabola(ctx, a, b, c, centerX, centerY, canvas);
    
    // Vẽ nghiệm (nếu có)
    drawRoots(ctx, a, b, c, centerX, centerY);
    
    // Vẽ đỉnh parabol
    drawVertex(ctx, a, b, c, centerX, centerY);
    
    // Thêm event listener cho hover
    addCanvasHoverEffect(canvas, centerX, centerY);
}

// Vẽ lưới
function drawGrid(ctx, canvas, centerX, centerY) {
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    
    // Vẽ các đường dọc
    for (let x = centerX % chartScale; x < canvas.width; x += chartScale) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    
    // Vẽ các đường ngang
    for (let y = centerY % chartScale; y < canvas.height; y += chartScale) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

// Vẽ trục tọa độ
function drawAxes(ctx, canvas, centerX, centerY) {
    ctx.strokeStyle = '#6c757d';
    ctx.lineWidth = 2;
    
    // Trục X
    if (centerY >= 0 && centerY <= canvas.height) {
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(canvas.width, centerY);
        ctx.stroke();
        
        // Mũi tên trục X
        ctx.beginPath();
        ctx.moveTo(canvas.width - 10, centerY - 5);
        ctx.lineTo(canvas.width, centerY);
        ctx.lineTo(canvas.width - 10, centerY + 5);
        ctx.stroke();
    }
    
    // Trục Y
    if (centerX >= 0 && centerX <= canvas.width) {
        ctx.beginPath();
        ctx.moveTo(centerX, 0);
        ctx.lineTo(centerX, canvas.height);
        ctx.stroke();
        
        // Mũi tên trục Y
        ctx.beginPath();
        ctx.moveTo(centerX - 5, 10);
        ctx.lineTo(centerX, 0);
        ctx.lineTo(centerX + 5, 10);
        ctx.stroke();
    }
    
    // Vẽ số trên trục
    drawAxisLabels(ctx, canvas, centerX, centerY);
}

// Vẽ nhãn trên trục
function drawAxisLabels(ctx, canvas, centerX, centerY) {
    ctx.fillStyle = '#6c757d';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    
    // Nhãn trục X
    if (centerY >= 20 && centerY <= canvas.height - 20) {
        for (let i = -10; i <= 10; i++) {
            if (i === 0) continue;
            const x = centerX + i * chartScale;
            if (x >= 20 && x <= canvas.width - 20) {
                ctx.fillText(i.toString(), x, centerY + 15);
            }
        }
    }
    
    // Nhãn trục Y
    ctx.textAlign = 'right';
    if (centerX >= 20 && centerX <= canvas.width - 20) {
        for (let i = -10; i <= 10; i++) {
            if (i === 0) continue;
            const y = centerY - i * chartScale;
            if (y >= 20 && y <= canvas.height - 20) {
                ctx.fillText(i.toString(), centerX - 8, y + 4);
            }
        }
    }
    
    // Gốc tọa độ
    if (centerX >= 20 && centerX <= canvas.width - 20 && 
        centerY >= 20 && centerY <= canvas.height - 20) {
        ctx.textAlign = 'right';
        ctx.fillText('0', centerX - 8, centerY + 15);
    }
}

// Vẽ parabol
function drawParabola(ctx, a, b, c, centerX, centerY, canvas) {
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    let firstPoint = true;
    const step = 0.1;
    const xRange = canvas.width / chartScale;
    
    for (let x = -xRange; x <= xRange; x += step) {
        const y = a * x * x + b * x + c;
        const canvasX = centerX + x * chartScale;
        const canvasY = centerY - y * chartScale;
        
        if (canvasX >= 0 && canvasX <= canvas.width && 
            canvasY >= -100 && canvasY <= canvas.height + 100) {
            if (firstPoint) {
                ctx.moveTo(canvasX, canvasY);
                firstPoint = false;
            } else {
                ctx.lineTo(canvasX, canvasY);
            }
        }
    }
    
    ctx.stroke();
}

// Vẽ nghiệm
function drawRoots(ctx, a, b, c, centerX, centerY) {
    const delta = b * b - 4 * a * c;
    
    if (delta >= 0) {
        ctx.fillStyle = '#dc3545';
        const sqrtDelta = Math.sqrt(delta);
        const x1 = (-b + sqrtDelta) / (2 * a);
        const x2 = (-b - sqrtDelta) / (2 * a);
        
        // Vẽ nghiệm x1
        const canvasX1 = centerX + x1 * chartScale;
        if (canvasX1 >= 0 && canvasX1 <= canvas.width) {
            ctx.beginPath();
            ctx.arc(canvasX1, centerY, 6, 0, 2 * Math.PI);
            ctx.fill();
            
            // Label cho x1
            ctx.fillStyle = '#dc3545';
            ctx.font = 'bold 12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`x₁ = ${formatNumber(x1)}`, canvasX1, centerY + 25);
        }
        
        // Vẽ nghiệm x2 (nếu khác x1)
        if (delta > 0) {
            const canvasX2 = centerX + x2 * chartScale;
            if (canvasX2 >= 0 && canvasX2 <= canvas.width) {
                ctx.fillStyle = '#dc3545';
                ctx.beginPath();
                ctx.arc(canvasX2, centerY, 6, 0, 2 * Math.PI);
                ctx.fill();
                
                // Label cho x2
                ctx.font = 'bold 12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(`x₂ = ${formatNumber(x2)}`, canvasX2, centerY + 25);
            }
        }
    }
}

// Vẽ đỉnh parabol
function drawVertex(ctx, a, b, c, centerX, centerY) {
    const xVertex = -b / (2 * a);
    const yVertex = a * xVertex * xVertex + b * xVertex + c;
    
    const canvasX = centerX + xVertex * chartScale;
    const canvasY = centerY - yVertex * chartScale;
    
    if (canvasX >= 0 && canvasX <= canvas.width && 
        canvasY >= 0 && canvasY <= canvas.height) {
        // Vẽ điểm đỉnh
        ctx.fillStyle = '#28a745';
        ctx.beginPath();
        ctx.arc(canvasX, canvasY, 5, 0, 2 * Math.PI);
        ctx.fill();
        
        // Vẽ viền
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Label cho đỉnh
        ctx.fillStyle = '#28a745';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        const label = `Đỉnh (${formatNumber(xVertex)}, ${formatNumber(yVertex)})`;
        ctx.fillText(label, canvasX, canvasY - 15);
    }
}

// Thêm hiệu ứng hover
function addCanvasHoverEffect(canvas, centerX, centerY) {
    canvas.onmousemove = function(e) {
        const rect = canvas.getBoundingClientRect();
        const canvasX = e.clientX - rect.left;
        const canvasY = e.clientY - rect.top;
        
        const mathX = (canvasX - centerX) / chartScale;
        const mathY = (centerY - canvasY) / chartScale;
        
        const info = document.getElementById('chartInfo');
        info.textContent = `Tọa độ: (${mathX.toFixed(2)}, ${mathY.toFixed(2)})`;
    };
    
    canvas.onmouseleave = function() {
        const info = document.getElementById('chartInfo');
        info.textContent = 'Hover chuột lên biểu đồ để xem tọa độ';
    };
}

// Zoom functions
function zoomIn() {
    chartScale = Math.min(chartScale * 1.2, 100);
    redrawCurrentChart();
}

function zoomOut() {
    chartScale = Math.max(chartScale / 1.2, 5);
    redrawCurrentChart();
}

function resetZoom() {
    chartScale = 20;
    chartOffsetX = 0;
    chartOffsetY = 0;
    redrawCurrentChart();
}

// Vẽ lại biểu đồ hiện tại
function redrawCurrentChart() {
    const a = parseFloat(document.getElementById('a').value);
    const b = parseFloat(document.getElementById('b').value);
    const c = parseFloat(document.getElementById('c').value);
    
    if (!isNaN(a) && !isNaN(b) && !isNaN(c) && a !== 0) {
        drawChart(a, b, c);
    }
}