// components/data-flow.js
document.addEventListener('DOMContentLoaded', function() {
    initializeDataFlow();
    initializeMetrics();
    startDataFlowAnimation();
});

function initializeDataFlow() {
    // Agregar interactividad a los nodos del flujo
    const flowNodes = document.querySelectorAll('.flow-node');
    
    flowNodes.forEach(node => {
        node.addEventListener('click', function() {
            const nodeType = this.className.split(' ')[1].replace('-node', '');
            showNodeDetails(nodeType);
        });
        
        // Efectos de hover mejorados
        node.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            highlightConnectedArrows(this);
        });
        
        node.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            resetArrows();
        });
    });
    
    // Inicializar tooltips para etiquetas de datos
    initializeTooltips();
}

function initializeTooltips() {
    const dataLabels = document.querySelectorAll('.data-label');
    
    dataLabels.forEach(label => {
        label.setAttribute('title', `Protocolo: ${label.textContent}`);
    });
}

function showNodeDetails(nodeType) {
    const details = {
        'device': 'Dispositivos IoT: Sensores, cámaras y actuadores que generan datos en tiempo real',
        'gateway': 'IoT Gateway: Adapta protocolos, filtra y valida datos antes del envío',
        'ingestion': 'Data Ingestion: Microservicio que recibe y formatea datos para procesamiento',
        'processing': 'Stream Processing: Procesamiento en tiempo real con enriquecimiento y detección de anomalías',
        'storage': 'Time Series DB: Almacenamiento optimizado para datos temporales',
        'ai': 'AI Analytics: Modelos de machine learning para análisis predictivo',
        'dashboard': 'Dashboard: Visualización en tiempo real y sistema de alertas'
    };
    
    alert(`Nodo: ${nodeType.toUpperCase()}\n\n${details[nodeType]}`);
}

function highlightConnectedArrows(node) {
    const arrows = document.querySelectorAll('.flow-arrow, .bifurcation-arrow');
    arrows.forEach(arrow => {
        arrow.style.opacity = '0.3';
    });
    
    // Encontrar flechas conectadas (lógica simplificada)
    const nextArrow = node.nextElementSibling;
    const prevArrow = node.previousElementSibling;
    
    if (nextArrow && nextArrow.classList.contains('flow-arrow')) {
        nextArrow.style.opacity = '1';
        nextArrow.style.transform = 'scale(1.1)';
    }
    
    if (prevArrow && prevArrow.classList.contains('flow-arrow')) {
        prevArrow.style.opacity = '1';
        prevArrow.style.transform = 'scale(1.1)';
    }
}

function resetArrows() {
    const arrows = document.querySelectorAll('.flow-arrow, .bifurcation-arrow');
    arrows.forEach(arrow => {
        arrow.style.opacity = '1';
        arrow.style.transform = 'scale(1)';
    });
}

function initializeMetrics() {
    // Animar gráficas de métricas
    const chartBars = document.querySelectorAll('.chart-bar');
    
    chartBars.forEach(bar => {
        const originalWidth = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = originalWidth;
        }, 500);
    });
}

function startDataFlowAnimation() {
    // Simular flujo de datos en tiempo real
    setInterval(() => {
        simulateDataPacket();
    }, 3000);
}

function simulateDataPacket() {
    const nodes = document.querySelectorAll('.flow-node');
    let currentIndex = 0;
    
    const packetInterval = setInterval(() => {
        if (currentIndex > 0) {
            nodes[currentIndex - 1].style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
        }
        
        if (currentIndex < nodes.length) {
            nodes[currentIndex].style.boxShadow = '0 0 25px rgba(52, 152, 219, 0.7)';
            currentIndex++;
        } else {
            clearInterval(packetInterval);
            // Reset after completion
            setTimeout(() => {
                nodes.forEach(node => {
                    node.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                });
            }, 1000);
        }
    }, 300);
}

// Funciones para métricas en tiempo real
function updateRealTimeMetrics() {
    const metrics = [
        { element: '.metric-value', values: ['2.5 TB/día', '2.6 TB/día', '2.4 TB/día'] },
        { element: '.metric-value:nth-child(2)', values: ['~150ms', '~145ms', '~155ms'] },
        { element: '.metric-value:nth-child(3)', values: ['10,000 msg/s', '10,200 msg/s', '9,800 msg/s'] }
    ];
    
    metrics.forEach(metric => {
        const element = document.querySelector(metric.element);
        if (element) {
            const randomValue = metric.values[Math.floor(Math.random() * metric.values.length)];
            element.textContent = randomValue;
        }
    });
}

// Actualizar métricas cada 5 segundos
setInterval(updateRealTimeMetrics, 5000);