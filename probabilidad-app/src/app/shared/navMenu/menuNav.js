// Componente del botón de regreso
function createBackButton() {
    return `
        <div class="nav-back">
            <button class="btn btn-back" onclick="window.location.href='/'">
                <i class="fas fa-arrow-left"></i> Regresar
            </button>
        </div>
    `;
}

// Componente del menú de navegación
function createNavigationMenu() {
    return `
        <div class="nav-menu">
            <div class="dropdown">
                <button class="btn btn-menu dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="fas fa-ellipsis-v"></i>
                </button>
                <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
                    <li><a class="dropdown-item" href="/binomial-puntual"><i class="fas fa-coins me-2"></i>Binomial Puntual</a></li>
                    <li><a class="dropdown-item" href="/binomial-distribucion"><i class="fas fa-chart-bar me-2"></i>Distribución Binomial</a></li>
                    <li><a class="dropdown-item" href="/exponencial"><i class="fas fa-chart-line me-2"></i>Distribución Exponencial</a></li>
                    <li><a class="dropdown-item" href="/multinomial"><i class="fas fa-dice me-2"></i>Distribución Multinomial</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item" href="/"><i class="fas fa-home me-2"></i>Página Principal</a></li>
                </ul>
            </div>
        </div>
    `;
}

// Función para inicializar la navegación
function initNavigation() {
    document.addEventListener('DOMContentLoaded', function() {
        // Insertar el botón de regreso al principio del body
        document.body.insertAdjacentHTML('afterbegin', createBackButton());
        
        // Insertar el menú después del botón de regreso
        document.body.insertAdjacentHTML('afterbegin', createNavigationMenu());
    });
}

// Ejecutar automáticamente
initNavigation();