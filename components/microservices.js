// components/microservices.js - VERSIÓN CORREGIDA
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ microservices.js cargado correctamente');
    initializeArchitectureInteractions();
    startArchitectureAnimation();
    initializeTooltips();
    setupEventListeners();
});

function setupEventListeners() {
    console.log('🔄 Configurando event listeners...');
    
    // Event listeners para todos los componentes clickeables
    const clickableElements = document.querySelectorAll(
        '.component, .microservice, .database, .client, .flow-node, .model, .service'
    );
    
    console.log(`🎯 Encontrados ${clickableElements.length} elementos clickeables`);
    
    clickableElements.forEach((element, index) => {
        element.style.cursor = 'pointer';
        
        // Remover event listeners existentes para evitar duplicados
        element.replaceWith(element.cloneNode(true));
    });
    
    // Re-seleccionar después del clone
    const freshElements = document.querySelectorAll(
        '.component, .microservice, .database, .client, .flow-node, .model, .service'
    );
    
    freshElements.forEach(element => {
        element.addEventListener('click', handleElementClick);
        element.addEventListener('mouseenter', handleElementHover);
        element.addEventListener('mouseleave', handleElementLeave);
    });
    
    console.log('✅ Todos los event listeners configurados');
}

function handleElementClick(event) {
    const element = event.currentTarget;
    const elementType = getElementType(element);
    const elementName = getElementName(element);
    
    console.log(`🖱️ Click en: ${elementType} - ${elementName}`);
    
    switch(elementType) {
        case 'component':
            showComponentDetails(elementName, element);
            break;
        case 'microservice':
            showMicroserviceDetails(elementName, element);
            break;
        case 'database':
            showDatabaseDetails(elementName, element);
            break;
        case 'client':
            showClientDetails(elementName, element);
            break;
        case 'model':
            showModelDetails(elementName, element);
            break;
        case 'service':
            showServiceDetails(elementName, element);
            break;
        default:
            showGenericDetails(elementName, element);
    }
    
    // Efecto visual de click
    element.style.transform = 'scale(0.95)';
    setTimeout(() => {
        element.style.transform = '';
    }, 150);
}

function handleElementHover(event) {
    const element = event.currentTarget;
    element.style.transform = 'translateY(-5px) scale(1.02)';
    element.style.zIndex = '10';
    element.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
    
    showTooltip(getElementName(element), element);
}

function handleElementLeave(event) {
    const element = event.currentTarget;
    element.style.transform = '';
    element.style.zIndex = '';
    element.style.boxShadow = '';
}

function getElementType(element) {
    if (element.classList.contains('component')) return 'component';
    if (element.classList.contains('microservice')) return 'microservice';
    if (element.classList.contains('database')) return 'database';
    if (element.classList.contains('client')) return 'client';
    if (element.classList.contains('model')) return 'model';
    if (element.classList.contains('service')) return 'service';
    if (element.classList.contains('flow-node')) return 'component';
    return 'generic';
}

function getElementName(element) {
    const titleElement = element.querySelector('h3');
    return titleElement ? titleElement.textContent : 'Elemento sin nombre';
}

// FUNCIONES DE DETALLES ESPECÍFICAS
function showComponentDetails(componentName, element) {
    const details = {
        'Sensores Ambientales': {
            title: '🌡️ Sensores IoT Ambientales',
            description: 'Dispositivos que capturan datos ambientales en tiempo real desde diferentes ubicaciones.',
            specs: ['Temperatura: -40°C a 85°C', 'Humedad: 0-100% RH', 'Precisión: ±0.5°C', 'Frecuencia: 1 muestra/segundo'],
            protocols: ['MQTT', 'LoRaWAN', 'HTTP'],
            dataRate: '1 KB/día por sensor'
        },
        'Cámaras Inteligentes': {
            title: '📷 Cámaras Inteligentes IoT',
            description: 'Sistemas de visión artificial para monitorización y análisis en tiempo real.',
            specs: ['Resolución: 1080p/4K', 'FPS: 30', 'Almacenamiento: Cloud + Edge', 'IA: Detección de objetos'],
            protocols: ['RTSP', 'HTTP', 'ONVIF'],
            dataRate: '2-10 MB/minuto'
        },
        'Actuadores': {
            title: '⚡ Actuadores Inteligentes',
            description: 'Dispositivos de control que ejecutan acciones basadas en datos de sensores.',
            specs: ['Voltaje: 5V-24V DC', 'Interfaces: GPIO, I2C, SPI', 'Respuesta: <100ms', 'Potencia: 10W max'],
            protocols: ['MQTT', 'HTTP', 'CoAP'],
            dataRate: 'Comandos de control'
        },
        'IoT Gateway': {
            title: '🔌 IoT Gateway',
            description: 'Dispositivo central que agrega, procesa y transmite datos de múltiples sensores.',
            specs: ['CPU: Quad-core 1.8GHz', 'RAM: 4GB', 'Almacenamiento: 32GB', 'Conectividad: WiFi, Ethernet, 4G'],
            protocols: ['MQTT', 'HTTP/REST', 'WebSocket'],
            throughput: '10,000 mensajes/segundo'
        },
        'Protocol Adapter': {
            title: '🔄 Protocol Adapter',
            description: 'Adaptador que unifica diferentes protocolos IoT en una interfaz estándar.',
            specs: ['Protocolos soportados: 15+', 'Conversión: Tiempo real', 'Latencia: <10ms', 'Concurrente: 1000+ conexiones'],
            protocols: ['MQTT', 'CoAP', 'HTTP', 'WebSocket', 'LoRaWAN'],
            throughput: '5,000 mensajes/segundo'
        }
    };
    
    const detail = details[componentName];
    if (detail) {
        createDetailModal(detail.title, detail, element);
    } else {
        showGenericDetails(componentName, element);
    }
}

function showMicroserviceDetails(serviceName, element) {
    const details = {
        'Data Ingestion Service': {
            title: '📥 Data Ingestion Service',
            description: 'Microservicio responsable de recibir, validar y procesar datos entrantes de dispositivos IoT.',
            technologies: ['Node.js', 'Apache Kafka', 'Redis', 'MongoDB'],
            endpoints: [
                'POST /api/v1/ingest - Ingestionar datos',
                'GET /api/v1/health - Estado del servicio',
                'WS /realtime - WebSocket en tiempo real'
            ],
            metrics: ['Throughput: 10K msg/seg', 'Latencia: <50ms', 'Disponibilidad: 99.95%'],
            features: ['Validación de datos', 'Transformación en tiempo real', 'Balanceo de carga']
        },
        'Data Processing Service': {
            title: '⚡ Data Processing Service',
            description: 'Servicio de procesamiento en tiempo real para análisis y transformación de datos IoT.',
            technologies: ['Python', 'Apache Flink', 'Apache Kafka', 'Redis'],
            endpoints: [
                'POST /api/v1/process - Procesar stream',
                'GET /api/v1/metrics - Métricas de procesamiento'
            ],
            metrics: ['Eventos/seg: 5,000', 'Latencia: <100ms', 'CPU uso: 45%'],
            features: ['Stream processing', 'Agregación en ventanas', 'Filtrado inteligente']
        },
        'AI Analytics Service': {
            title: '🧠 AI Analytics Service',
            description: 'Servicio de inteligencia artificial para análisis predictivo y detección de anomalías.',
            technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Docker'],
            endpoints: [
                'POST /api/v1/predict - Predicciones',
                'POST /api/v1/train - Entrenar modelos',
                'GET /api/v1/models - Listar modelos'
            ],
            metrics: ['Precisión: 94%', 'Inference time: <200ms', 'Modelos activos: 12'],
            features: ['ML en tiempo real', 'Detección de anomalías', 'Aprendizaje continuo']
        },
        'Device Management': {
            title: '🔧 Device Management Service',
            description: 'Servicio para gestión completa del ciclo de vida de dispositivos IoT.',
            technologies: ['Spring Boot', 'PostgreSQL', 'Redis', 'WebSocket'],
            endpoints: [
                'CRUD /api/v1/devices - Gestión dispositivos',
                'POST /api/v1/firmware - Actualizaciones OTA',
                'WS /device-updates - Actualizaciones en tiempo real'
            ],
            metrics: ['Dispositivos: 50,000', 'Uptime: 99.9%', 'Actualizaciones/día: 1,200'],
            features: ['Provisioning automático', 'Monitoring en tiempo real', 'Actualizaciones OTA']
        }
    };
    
    const detail = details[serviceName];
    if (detail) {
        createDetailModal(detail.title, detail, element);
    }
}

function showDatabaseDetails(dbName, element) {
    const details = {
        'Time Series DB': {
            title: '💾 Time Series Database (InfluxDB)',
            description: 'Base de datos optimizada para datos temporales y métricas en tiempo real.',
            specs: ['Retención: 30 días', 'Compresión: 10:1', 'Escrituras/seg: 100,000', 'Consultas/seg: 5,000'],
            useCases: ['Métricas de sensores', 'Telemetría', 'Monitorización'],
            features: ['Alta velocidad escritura', 'Consultas temporales', 'Compresión eficiente']
        },
        'Relational DB': {
            title: '🗃️ Relational Database (PostgreSQL)',
            description: 'Base de datos relacional para datos estructurados y relaciones complejas.',
            specs: ['Capacidad: 1TB', 'Transacciones/seg: 2,000', 'Backups: Diarios', 'Réplicas: 3'],
            useCases: ['Datos maestros', 'Usuarios', 'Configuraciones'],
            features: ['ACID compliance', 'Foreign keys', 'Transacciones']
        },
        'Document DB': {
            title: '📄 Document Database (MongoDB)',
            description: 'Base de datos documental para datos semi-estructurados y flexibles.',
            specs: ['Documentos: 10M+', 'Tamaño: 500GB', 'Índices: 50+', 'Shards: 5'],
            useCases: ['Logs de eventos', 'Datos de sesión', 'Configuraciones dinámicas'],
            features: ['Esquema flexible', 'Escalabilidad horizontal', 'Consultas ricas']
        }
    };
    
    const detail = details[dbName];
    if (detail) {
        createDetailModal(detail.title, detail, element);
    }
}

function showClientDetails(clientName, element) {
    const details = {
        'Dashboard Web': {
            title: '💻 Dashboard Web',
            description: 'Interfaz web responsiva para visualización y control en tiempo real.',
            technologies: ['React', 'WebSocket', 'Chart.js', 'Material-UI'],
            features: ['Visualización tiempo real', 'Alertas push', 'Responsive design', 'Multi-tenant'],
            users: ['Operadores', 'Administradores', 'Analistas']
        },
        'Mobile App': {
            title: '📱 Mobile Application',
            description: 'Aplicación móvil nativa para iOS y Android con notificaciones push.',
            technologies: ['React Native', 'Firebase', 'APNs', 'FCM'],
            features: ['Notificaciones push', 'Modo offline', 'Geolocalización', 'Biometría'],
            users: ['Técnicos de campo', 'Supervisores', 'Usuarios finales']
        },
        'Admin Panel': {
            title: '👨‍💼 Admin Panel',
            description: 'Panel de administración para gestión del sistema y configuración.',
            technologies: ['Vue.js', 'REST API', 'Admin LTE', 'JWT'],
            features: ['Gestión de usuarios', 'Configuración sistema', 'Reportes', 'Auditoría'],
            users: ['Administradores', 'Super usuarios']
        }
    };
    
    const detail = details[clientName];
    if (detail) {
        createDetailModal(detail.title, detail, element);
    }
}

function showGenericDetails(name, element) {
    const modal = createBasicModal(name, `Detalles de ${name}`, element);
    document.body.appendChild(modal);
    showModal(modal);
}

// FUNCIÓN MEJORADA PARA CREAR MODALES
function createDetailModal(title, details, element) {
    const modal = document.createElement('div');
    modal.className = 'detail-modal';
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.9);
        background: white;
        padding: 0;
        border-radius: 15px;
        box-shadow: 0 25px 80px rgba(0,0,0,0.3);
        z-index: 1000;
        max-width: 600px;
        width: 95%;
        max-height: 85vh;
        overflow: hidden;
        opacity: 0;
        transition: all 0.3s ease;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    `;
    
    modal.innerHTML = `
        <div class="modal-header" style="
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 25px;
            position: relative;
        ">
            <h3 style="margin: 0; font-size: 1.4rem; display: flex; align-items: center; gap: 10px;">
                ${title}
            </h3>
            <button class="close-modal" onclick="this.closest('.detail-modal').remove(); document.querySelector('.modal-overlay')?.remove();" 
                style="
                    background: rgba(255,255,255,0.2);
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                    position: absolute;
                    top: 20px;
                    right: 20px;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">×</button>
        </div>
        
        <div class="modal-content" style="padding: 25px; max-height: 60vh; overflow-y: auto;">
            <div class="description-section" style="margin-bottom: 20px;">
                <h4 style="color: #2c3e50; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    📝 Descripción
                </h4>
                <p style="color: #555; line-height: 1.6; margin: 0;">${details.description}</p>
            </div>
            
            ${details.technologies ? `
            <div class="technologies-section" style="margin-bottom: 20px;">
                <h4 style="color: #2c3e50; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    🛠️ Tecnologías
                </h4>
                <div class="tech-tags" style="display: flex; flex-wrap: wrap; gap: 8px;">
                    ${details.technologies.map(tech => `
                        <span style="background: #3498db; color: white; padding: 6px 12px; border-radius: 15px; font-size: 0.85rem;">
                            ${tech}
                        </span>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            
            ${details.specs ? `
            <div class="specs-section" style="margin-bottom: 20px;">
                <h4 style="color: #2c3e50; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    ⚙️ Especificaciones
                </h4>
                <div class="specs-list" style="display: flex; flex-direction: column; gap: 8px;">
                    ${details.specs.map(spec => `
                        <div style="display: flex; align-items: center; gap: 10px; padding: 8px; background: #f8f9fa; border-radius: 8px;">
                            <span style="color: #27ae60;">✓</span>
                            <span style="color: #555;">${spec}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            
            ${details.endpoints ? `
            <div class="endpoints-section" style="margin-bottom: 20px;">
                <h4 style="color: #2c3e50; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    🔌 Endpoints
                </h4>
                <div class="endpoints-list" style="display: flex; flex-direction: column; gap: 8px;">
                    ${details.endpoints.map(endpoint => `
                        <code style="
                            background: #2c3e50; 
                            color: #ecf0f1; 
                            padding: 10px; 
                            border-radius: 6px; 
                            font-family: 'Courier New', monospace;
                            font-size: 0.85rem;
                            border-left: 4px solid #3498db;
                        ">${endpoint}</code>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            
            ${details.metrics ? `
            <div class="metrics-section" style="margin-bottom: 20px;">
                <h4 style="color: #2c3e50; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    📊 Métricas
                </h4>
                <div class="metrics-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px;">
                    ${details.metrics.map(metric => `
                        <div style="background: linear-gradient(135deg, #3498db, #2980b9); color: white; padding: 15px; border-radius: 8px; text-align: center;">
                            <div style="font-size: 0.9rem; opacity: 0.9;">${metric}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
            
            ${details.features ? `
            <div class="features-section">
                <h4 style="color: #2c3e50; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    ✨ Características
                </h4>
                <div class="features-list" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px;">
                    ${details.features.map(feature => `
                        <div style="background: #e8f6f3; color: #27ae60; padding: 10px; border-radius: 8px; text-align: center; font-size: 0.9rem;">
                            ${feature}
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
        </div>
    `;
    
    return modal;
}

function createBasicModal(title, content, element) {
    const modal = document.createElement('div');
    modal.className = 'basic-modal';
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.9);
        background: white;
        padding: 30px;
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        z-index: 1000;
        max-width: 500px;
        width: 90%;
        opacity: 0;
        transition: all 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div class="modal-header">
            <h3>${title}</h3>
            <button class="close-modal" onclick="this.parentElement.parentElement.remove(); document.querySelector('.modal-overlay')?.remove();">×</button>
        </div>
        <div class="modal-content">
            <p>${content}</p>
        </div>
    `;
    
    return modal;
}

function showModal(modal) {
    // Prevenir múltiples modales
    const existingModal = document.querySelector('.detail-modal, .basic-modal');
    const existingOverlay = document.querySelector('.modal-overlay');
    
    if (existingModal) existingModal.remove();
    if (existingOverlay) existingOverlay.remove();
    
    document.body.style.overflow = 'hidden';
    
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(5px);
        z-index: 999;
    `;
    overlay.onclick = () => {
        modal.remove();
        overlay.remove();
        document.body.style.overflow = '';
    };
    
    document.body.appendChild(overlay);
    document.body.appendChild(modal);
    
    // Animación de entrada
    setTimeout(() => {
        modal.style.opacity = '1';
        modal.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);
}

function showTooltip(message, element) {
    // Remover tooltip existente
    const existingTooltip = document.querySelector('.custom-tooltip');
    if (existingTooltip) existingTooltip.remove();
    
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    tooltip.textContent = `Click para detalles: ${message}`;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 0.8rem;
        z-index: 1000;
        white-space: nowrap;
        pointer-events: none;
        transform: translateY(-100%);
        margin-top: -10px;
    `;
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = (rect.left + rect.width / 2) + 'px';
    tooltip.style.top = (rect.top - 10) + 'px';
    tooltip.style.transform = 'translateX(-50%) translateY(-100%)';
    
    document.body.appendChild(tooltip);
    
    // Posicionamiento mejorado
    setTimeout(() => {
        const tooltipRect = tooltip.getBoundingClientRect();
        if (tooltipRect.left < 10) {
            tooltip.style.left = '10px';
            tooltip.style.transform = 'translateY(-100%)';
        }
        if (tooltipRect.right > window.innerWidth - 10) {
            tooltip.style.left = (window.innerWidth - tooltipRect.width - 10) + 'px';
            tooltip.style.transform = 'translateY(-100%)';
        }
    }, 10);
    
    // Auto-remover después de 3 segundos
    setTimeout(() => {
        if (tooltip.parentElement) {
            tooltip.remove();
        }
    }, 3000);
}

// FUNCIONES DE ANIMACIÓN (mantener las existentes)
function initializeArchitectureInteractions() {
    console.log('🎮 Inicializando interacciones de arquitectura...');
}

function startArchitectureAnimation() {
    console.log('🎬 Iniciando animaciones...');
    // Las animaciones existentes...
}

function initializeTooltips() {
    console.log('💡 Inicializando tooltips...');
}

// Asegurar que las funciones sean globales
window.handleElementClick = handleElementClick;
window.handleElementHover = handleElementHover;
window.handleElementLeave = handleElementLeave;
window.showComponentDetails = showComponentDetails;
window.showMicroserviceDetails = showMicroserviceDetails;
window.showDatabaseDetails = showDatabaseDetails;
window.showClientDetails = showClientDetails;
window.showModal = showModal;