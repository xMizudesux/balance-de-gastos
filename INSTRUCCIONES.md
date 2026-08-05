<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Balance de Gastos - Control Financiero Inteligente</title>

    <!-- PWA: Manifest e íconos -->
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#6366f1">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="Balance">
    <link rel="apple-touch-icon" href="icons/icon-192.png">
    <link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">

    <!-- SEO -->
    <meta name="description" content="Control de ingresos y egresos financieros. Funciona sin internet.">

    <!-- Google Fonts -->
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap">
    <!-- FontAwesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="styles.css">
</head>
<body>

    <div class="app-container">
        
        <!-- CABECERA -->
        <header class="app-header">
            <div class="logo-section">
                <div class="logo-icon">
                    <i class="fa-solid fa-wallet"></i>
                </div>
                <div class="logo-text">
                    <h1>Balance de Gastos</h1>
                    <p>Control Financiero Inteligente y Seguro</p>
                </div>
            </div>
            
            <!-- Controles de Navegación del Sistema -->
            <nav class="app-nav">
                <button class="nav-tab active" data-tab="dashboard-tab" id="nav-dashboard">
                    <i class="fa-solid fa-chart-pie"></i> Resumen
                </button>
                <button class="nav-tab" data-tab="transactions-tab" id="nav-transactions">
                    <i class="fa-solid fa-money-bill-transfer"></i> Transacciones
                </button>
                <button class="nav-tab" data-tab="fixed-expenses-tab" id="nav-fixed-expenses">
                    <i class="fa-solid fa-calendar-days"></i> Gastos Fijos
                </button>
                <button class="nav-tab" data-tab="budgets-tab" id="nav-budgets">
                    <i class="fa-solid fa-sliders"></i> Presupuestos
                </button>
                <button class="nav-tab" data-tab="notes-tab" id="nav-notes">
                    <i class="fa-solid fa-file-invoice"></i> Notas y Artículos
                </button>
                <button class="nav-tab" data-tab="settings-tab" id="nav-settings">
                    <i class="fa-solid fa-gears"></i> Ajustes
                </button>
            </nav>

            <div class="header-controls">
                <button class="theme-toggle-btn" id="theme-toggle" title="Cambiar Tema" aria-label="Cambiar Tema">
                    <i class="fa-solid fa-moon"></i>
                </button>
            </div>
        </header>

        <!-- SECCIÓN 1: DASHBOARD / RESUMEN -->
        <main class="tab-content active" id="dashboard-tab">
            <div class="dashboard-grid">
                
                <!-- KPI Saldo Neto -->
                <div class="kpi-card" id="kpi-balance">
                    <div class="kpi-header">
                        <span>Saldo Total</span>
                        <div class="kpi-icon">
                            <i class="fa-solid fa-scale-balanced"></i>
                        </div>
                    </div>
                    <div class="kpi-value" id="total-balance-val">$0.00</div>
                    <div class="kpi-desc" id="total-balance-desc">Tu balance neto actual</div>
                </div>

                <!-- KPI Ingresos -->
                <div class="kpi-card income" id="kpi-income">
                    <div class="kpi-header">
                        <span>Ingresos Totales</span>
                        <div class="kpi-icon">
                            <i class="fa-solid fa-circle-arrow-up"></i>
                        </div>
                    </div>
                    <div class="kpi-value" id="total-income-val">$0.00</div>
                    <div class="kpi-desc">Flujo de entrada total</div>
                </div>

                <!-- KPI Egresos -->
                <div class="kpi-card expense" id="kpi-expense">
                    <div class="kpi-header">
                        <span>Egresos Totales</span>
                        <div class="kpi-icon">
                            <i class="fa-solid fa-circle-arrow-down"></i>
                        </div>
                    </div>
                    <div class="kpi-value" id="total-expense-val">$0.00</div>
                    <div class="kpi-desc">Flujo de salida registrado</div>
                </div>

                <!-- KPI Tasa de Ahorro -->
                <div class="kpi-card savings" id="kpi-savings">
                    <div class="kpi-header">
                        <span>Tasa de Ahorro</span>
                        <div class="kpi-icon">
                            <i class="fa-solid fa-piggy-bank"></i>
                        </div>
                    </div>
                    <div class="kpi-value" id="savings-rate-val">0%</div>
                    <div class="kpi-desc" id="savings-rate-desc">Ingresos ahorrados</div>
                </div>

                <!-- Fila de Gráficos -->
                <div class="charts-row">
                    <!-- Gráfico Histórico -->
                    <div class="chart-card">
                        <div class="chart-title">
                            <h3><i class="fa-solid fa-chart-column"></i> Evolución Mensual</h3>
                            <span style="font-size:0.75rem; color:var(--text-secondary);">Últimos meses</span>
                        </div>
                        <div class="chart-container">
                            <canvas id="monthlyTrendChart"></canvas>
                        </div>
                    </div>

                    <!-- Gráfico Distribución Categorías -->
                    <div class="chart-card">
                        <div class="chart-title">
                            <h3><i class="fa-solid fa-chart-pie"></i> Gastos por Categoría</h3>
                            <span style="font-size:0.75rem; color:var(--text-secondary);">Mes actual</span>
                        </div>
                        <div class="chart-container">
                            <canvas id="categoryDistributionChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Resumen de Consumo de Presupuestos -->
                <div class="budgets-summary-dashboard">
                    <div class="chart-title">
                        <h3><i class="fa-solid fa-gauge-high"></i> Estado de tus Presupuestos</h3>
                        <span style="font-size:0.75rem; color:var(--text-secondary);">Límites mensuales actuales</span>
                    </div>
                    <div class="budget-progress-list" id="dashboard-budget-list">
                        <!-- Generado dinámicamente por JavaScript -->
                    </div>
                </div>

            </div>
        </main>

        <!-- SECCIÓN 2: TRANSACCIONES -->
        <section class="tab-content" id="transactions-tab">
            <div class="transactions-layout">
                
                <!-- Columna Izquierda: Formulario Nueva Transacción -->
                <div class="content-card">
                    <h2><i class="fa-solid fa-circle-plus"></i> Nueva Transacción</h2>
                    
                    <form id="transaction-form" novalidate>
                        <!-- Selector de Tipo -->
                        <div class="form-group">
                            <label>Tipo de Transacción</label>
                            <div class="type-selector">
                                <button type="button" class="type-btn active income" id="type-income-btn" data-type="income">
                                    <i class="fa-solid fa-arrow-trend-up"></i> Ingreso
                                </button>
                                <button type="button" class="type-btn expense" id="type-expense-btn" data-type="expense">
                                    <i class="fa-solid fa-arrow-trend-down"></i> Egreso
                                </button>
                            </div>
                        </div>

                        <!-- Concepto/Nombre -->
                        <div class="form-group">
                            <label for="tx-concept">Concepto / Título</label>
                            <input type="text" id="tx-concept" class="input-field" placeholder="Ej: Sueldo, Supermercado, Alquiler" required>
                        </div>

                        <!-- Fila: Monto y Fecha -->
                        <div class="form-row">
                            <div class="form-group">
                                <label for="tx-amount">Monto ($)</label>
                                <input type="number" id="tx-amount" class="input-field" placeholder="0.00" min="0.01" step="0.01" required>
                            </div>
                            <div class="form-group">
                                <label for="tx-date">Fecha</label>
                                <input type="date" id="tx-date" class="input-field" required>
                            </div>
                        </div>

                        <!-- Categoría -->
                        <div class="form-group">
                            <label for="tx-category">Categoría</label>
                            <select id="tx-category" class="input-field" required>
                                <!-- Opciones cargadas dinámicamente en base al tipo por JS -->
                            </select>
                        </div>

                        <!-- Notas Opcionales -->
                        <div class="form-group">
                            <label for="tx-notes">Notas / Comentario (Opcional)</label>
                            <textarea id="tx-notes" class="input-field" rows="3" placeholder="Detalles de la compra, factura..." style="resize: none;"></textarea>
                        </div>

                        <button type="submit" class="btn" style="width: 100%;">
                            <i class="fa-solid fa-check"></i> Registrar Transacción
                        </button>
                    </form>
                </div>

                <!-- Columna Derecha: Historial e Historial Detallado -->
                <div class="content-card">
                    <h2><i class="fa-solid fa-clock-rotate-left"></i> Historial de Movimientos</h2>
                    
                    <!-- Barra de Búsqueda y Filtros -->
                    <div class="filters-bar">
                        <div class="search-wrapper">
                            <i class="fa-solid fa-magnifying-glass search-icon"></i>
                            <input type="text" id="filter-search" class="input-field" placeholder="Buscar concepto o notas...">
                        </div>
                        
                        <div class="filter-group">
                            <select id="filter-type" class="input-field" style="padding: 0.5rem; font-size: 0.85rem;">
                                <option value="all">Todos los Tipos</option>
                                <option value="income">Ingresos</option>
                                <option value="expense">Egresos</option>
                            </select>
                        </div>

                        <div class="filter-group">
                            <select id="filter-category" class="input-field" style="padding: 0.5rem; font-size: 0.85rem;">
                                <option value="all">Todas las Categorías</option>
                                <!-- Categorías cargadas dinámicamente -->
                            </select>
                        </div>

                        <div class="filter-group">
                            <select id="filter-date" class="input-field" style="padding: 0.5rem; font-size: 0.85rem;">
                                <option value="all">Todo el tiempo</option>
                                <option value="this-month">Este Mes</option>
                                <option value="last-month">Mes Anterior</option>
                                <option value="custom">Rango Personalizado</option>
                            </select>
                        </div>
                    </div>

                    <!-- Inputs de Rango de Fecha Personalizado (Ocultos por defecto) -->
                    <div class="form-row" id="custom-date-range" style="display: none; background: rgba(255,255,255,0.01); padding: 0.75rem; border-radius: 8px; border: 1px dashed var(--panel-border);">
                        <div class="form-group">
                            <label for="filter-start-date">Desde</label>
                            <input type="date" id="filter-start-date" class="input-field">
                        </div>
                        <div class="form-group">
                            <label for="filter-end-date">Hasta</label>
                            <input type="date" id="filter-end-date" class="input-field">
                        </div>
                    </div>

                    <!-- Lista de Transacciones -->
                    <div class="transactions-list-container" id="transactions-list-container">
                        <!-- El listado o estado vacío se generará dinámicamente -->
                    </div>
                </div>

            </div>
        </section>

        <!-- SECCIÓN DE GASTOS FIJOS -->
        <section class="tab-content" id="fixed-expenses-tab">
            <div class="transactions-layout">
                
                <!-- Columna Izquierda: Formulario Agregar Gasto Fijo -->
                <div class="content-card">
                    <h2><i class="fa-solid fa-calendar-plus"></i> Registrar Gasto Fijo</h2>
                    <p style="color:var(--text-secondary); font-size:0.8rem; margin-top:-0.5rem;">Registra los egresos fijos mensuales para proyectar el presupuesto del mes siguiente.</p>
                    
                    <form id="fixed-expense-form" novalidate>
                        <!-- Concepto/Nombre -->
                        <div class="form-group">
                            <label for="fx-concept">Concepto / Servicio</label>
                            <input type="text" id="fx-concept" class="input-field" placeholder="Ej: Suscripción Netflix, Internet, Gimnasio" required>
                        </div>

                        <!-- Fila: Monto y Día de vencimiento -->
                        <div class="form-row">
                            <div class="form-group">
                                <label for="fx-amount">Monto ($)</label>
                                <input type="number" id="fx-amount" class="input-field" placeholder="0.00" min="0.01" step="0.01" required>
                            </div>
                            <div class="form-group">
                                <label for="fx-due-day">Día de Pago (1-31)</label>
                                <input type="number" id="fx-due-day" class="input-field" placeholder="Ej: 10" min="1" max="31" required>
                            </div>
                        </div>

                        <!-- Es Compra en Cuotas -->
                        <div class="form-group" style="flex-direction: row; align-items: center; gap: 0.5rem; margin-top: 0.25rem; margin-bottom: 0.25rem;">
                            <input type="checkbox" id="fx-is-installment" style="width: 18px; height: 18px; cursor: pointer;">
                            <label for="fx-is-installment" style="cursor: pointer; user-select: none; font-size: 0.85rem; color: var(--text-secondary);">¿Es una compra en cuotas?</label>
                        </div>

                        <!-- Detalle de Cuotas (Oculto por defecto) -->
                        <div class="form-row" id="fx-installment-fields" style="display: none; background: rgba(255,255,255,0.01); padding: 0.75rem; border-radius: var(--radius-md); border: 1px dashed var(--panel-border); margin-bottom: 0.75rem;">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label for="fx-total-installments">Cuotas Totales</label>
                                <input type="number" id="fx-total-installments" class="input-field" style="padding: 0.5rem;" placeholder="12" min="1">
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label for="fx-paid-installments">Cuotas Pagadas</label>
                                <input type="number" id="fx-paid-installments" class="input-field" style="padding: 0.5rem;" placeholder="0" min="0" value="0">
                            </div>
                        </div>

                        <!-- Categoría -->
                        <div class="form-group">
                            <label for="fx-category">Categoría de Egreso</label>
                            <select id="fx-category" class="input-field" required>
                                <!-- Se cargará dinámicamente por JS -->
                            </select>
                        </div>

                        <button type="submit" class="btn" style="width: 100%;">
                            <i class="fa-solid fa-floppy-disk"></i> Guardar Gasto Fijo
                        </button>
                    </form>
                </div>

                <!-- Columna Derecha: Cronograma de Pagos y Previsiones -->
                <div class="content-card">
                    <h2><i class="fa-solid fa-calendar-days"></i> Cronograma de Gastos Fijos</h2>
                    
                    <!-- Tarjeta de Resumen / Proyección -->
                    <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 1.5rem; background: rgba(255,255,255,0.02); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--panel-border);">
                        <div>
                            <span style="font-size: 0.8rem; color: var(--text-secondary); text-transform: uppercase; font-weight: 600;">Suma de Gastos Fijos</span>
                            <div class="kpi-value" id="fx-total-val" style="font-size: 1.8rem; color: var(--color-expense); margin-top: 0.25rem;">$0.00</div>
                        </div>
                        <div>
                            <span style="font-size: 0.8rem; color: var(--text-secondary); text-transform: uppercase; font-weight: 600;">Previsión Mes Próximo</span>
                            <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.35rem; line-height: 1.4;" id="fx-projection-desc">Tus gastos fijos consumen un 0% de tus ingresos totales históricos.</p>
                        </div>
                    </div>

                    <!-- Listado dinámico -->
                    <div class="transactions-list-container" id="fixed-expenses-list-container" style="max-height: 420px;">
                        <!-- Se generará por JS -->
                    </div>
                </div>

            </div>
        </section>

        <!-- SECCIÓN 3: PRESUPUESTOS -->
        <section class="tab-content" id="budgets-tab">
            <div class="content-card">
                <h2><i class="fa-solid fa-sliders"></i> Presupuestos Límites por Categoría de Egreso</h2>
                <p style="color:var(--text-secondary); font-size:0.9rem;">Establece un límite de egresos para cada categoría. El sistema te advertirá cuando superes el límite presupuestado en un mes.</p>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin-top: 1rem;">
                    <!-- Ajustes de Presupuestos -->
                    <div class="content-card" style="padding: 1.5rem; gap: 1rem;">
                        <h3>Configurar Límites</h3>
                        <form id="budgets-form" style="display: flex; flex-direction: column; gap: 1rem;">
                            <div id="budget-inputs-container" style="display: flex; flex-direction: column; gap: 0.75rem; max-height: 380px; overflow-y: auto; padding-right: 0.25rem;">
                                <!-- Se crearán inputs numéricos por categoría de gasto dinámicamente -->
                            </div>
                            <button type="submit" class="btn" style="width: 100%;">
                                <i class="fa-solid fa-floppy-disk"></i> Guardar Límites
                            </button>
                        </form>
                    </div>

                    <!-- Gestionar Categorías -->
                    <div class="content-card" style="padding: 1.5rem; gap: 1rem;">
                        <h3>Gestionar Categorías</h3>
                        <p style="color:var(--text-secondary); font-size:0.8rem;">Crea nuevas categorías personalizadas o elimina las creadas.</p>
                        
                        <!-- Formulario Nueva Categoría -->
                        <form id="new-category-form" style="display: flex; flex-direction: column; gap: 0.75rem;">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label for="cat-type">Tipo de Categoría</label>
                                <select id="cat-type" class="input-field" style="padding: 0.5rem;" required>
                                    <option value="expense">Egreso</option>
                                    <option value="income">Ingreso</option>
                                </select>
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label for="cat-name">Nombre</label>
                                <input type="text" id="cat-name" class="input-field" style="padding: 0.5rem;" placeholder="Ej: Mascotas, Regalos" required>
                            </div>
                            <div class="form-row" style="gap: 0.5rem;">
                                <div class="form-group" style="margin-bottom: 0; flex-grow: 2;">
                                    <label for="cat-icon">Icono</label>
                                    <select id="cat-icon" class="input-field" style="padding: 0.5rem;" required>
                                        <option value="fa-paw">🐾 Huella</option>
                                        <option value="fa-gift">🎁 Regalo</option>
                                        <option value="fa-plane">✈️ Viajes</option>
                                        <option value="fa-dumbbell">🏋️ Gimnasio</option>
                                        <option value="fa-heart">❤️ Salud / Bienestar</option>
                                        <option value="fa-couch"> Couch / Hogar</option>
                                        <option value="fa-shirt">👕 Ropa</option>
                                        <option value="fa-circle-dollar-to-slot">💰 Propina / Extra</option>
                                        <option value="fa-scissors">✂️ Peluquería</option>
                                        <option value="fa-graduation-cap">🎓 Estudios</option>
                                        <option value="fa-gas-pump">⛽ Combustible</option>
                                        <option value="fa-gamepad">🎮 Entretenimiento</option>
                                        <option value="fa-tags">🏷️ Compras</option>
                                        <option value="fa-briefcase">💼 Negocio</option>
                                        <option value="fa-chart-line">📈 Inversiones</option>
                                        <option value="fa-utensils">🍴 Restaurante</option>
                                        <option value="fa-laptop-code">💻 Tecnología</option>
                                        <option value="fa-ellipsis">⚙️ Otros</option>
                                    </select>
                                </div>
                                <div class="form-group" style="margin-bottom: 0; width: 80px; flex-shrink: 0;">
                                    <label for="cat-color">Color</label>
                                    <input type="color" id="cat-color" class="input-field" style="padding: 0.15rem; height: 38px; cursor: pointer;" value="#6366f1" required>
                                </div>
                            </div>
                            <button type="submit" class="btn" style="padding: 0.5rem 1rem; font-size: 0.9rem; width: 100%;">
                                <i class="fa-solid fa-plus"></i> Agregar Categoría
                            </button>
                        </form>

                        <!-- Lista de Categorías a Eliminar -->
                        <div style="margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.5rem; flex-grow: 1;">
                            <h4 style="font-size: 0.95rem; border-bottom: 1px solid var(--panel-border); padding-bottom: 0.25rem;">Eliminar Categorías Creadas</h4>
                            <div id="delete-categories-list" style="display: flex; flex-direction: column; gap: 0.5rem; max-height: 180px; overflow-y: auto; padding-right: 0.25rem;">
                                <!-- Se llenará dinámicamente con las categorías creadas por el usuario -->
                            </div>
                        </div>
                    </div>

                    <!-- Vista detallada / consumo de presupuestos -->
                    <div class="content-card" style="padding: 1.5rem; gap: 1rem;">
                        <h3>Consumo en el Mes</h3>
                        <p style="color:var(--text-secondary); font-size:0.8rem; margin-bottom: 0.5rem;">Egresos actuales frente a los límites establecidos.</p>
                        <div class="budget-progress-list" id="budgets-page-progress" style="grid-template-columns: 1fr; gap: 1rem; max-height: 480px; overflow-y: auto; padding-right: 0.25rem;">
                            <!-- Detalle cargado por JS -->
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- SECCIÓN 4: NOTAS Y ARTÍCULOS -->
        <section class="tab-content" id="notes-tab">
            <div class="notes-layout">
                
                <!-- Columna Izquierda: Listado y Carga -->
                <div class="notes-sidebar">
                    <div class="content-card" style="padding: 1.25rem;">
                        <button class="btn" id="new-note-btn" style="width: 100%;">
                            <i class="fa-solid fa-plus"></i> Nueva Nota
                        </button>
                    </div>

                    <div class="content-card" style="flex-grow: 1; min-height: 250px; padding: 1.25rem; gap: 1rem;">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
                            <h3>Mis Notas</h3>
                            <button id="undo-delete-note-btn" title="Deshacer eliminación" aria-label="Deshacer eliminación">
                                <i class="fa-solid fa-rotate-left"></i> Deshacer
                            </button>
                        </div>
                        <div class="notes-list" id="notes-list-container">
                            <!-- Lista generada por JS -->
                        </div>
                    </div>

                    <!-- Zona Drag & Drop -->
                    <div class="drag-drop-zone" id="drag-drop-zone">
                        <i class="fa-solid fa-file-arrow-up"></i>
                        <div>
                            <p style="font-weight: 600; font-size: 0.9rem;">Arrastra artículos aquí</p>
                            <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">Admite archivos .txt, .md o .json</p>
                        </div>
                        <div class="file-input-wrapper">
                            <button class="btn btn-secondary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">o buscar archivo</button>
                            <input type="file" id="note-file-picker" accept=".txt,.md,.json">
                        </div>
                    </div>
                </div>

                <!-- Columna Derecha: Editor de Notas -->
                <div class="content-card">
                    <div class="note-editor-wrapper">
                        <div class="form-group" style="margin-bottom: 0;">
                            <label for="note-title">Título de la Nota</label>
                            <input type="text" id="note-title" class="input-field" placeholder="Escribe un título..." style="font-size: 1.2rem; font-weight: 600;">
                        </div>

                        <div class="form-group" style="margin-bottom: 0;">
                            <label for="note-content">Contenido</label>
                            <textarea id="note-content" class="editor-textarea" placeholder="Escribe anotaciones de tus gastos, planes financieros, importaciones de facturas..."></textarea>
                        </div>

                        <div class="note-editor-actions">
                            <button class="btn btn-secondary btn-danger" id="delete-note-btn">
                                <i class="fa-solid fa-trash-can"></i> Eliminar
                            </button>
                            <button class="btn" id="save-note-btn">
                                <i class="fa-solid fa-floppy-disk"></i> Guardar Nota
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        <!-- SECCIÓN 5: AJUSTES -->
        <section class="tab-content" id="settings-tab">
            <div class="settings-grid">
                
                <!-- Gestión de Base de Datos -->
                <div class="content-card">
                    <h2><i class="fa-solid fa-database"></i> Gestión de Datos</h2>
                    <p style="color:var(--text-secondary); font-size:0.9rem;">Tus datos financieros se guardan únicamente de forma local en tu navegador. Puedes exportar copias de seguridad o vaciar la base de datos.</p>
                    
                    <div class="data-card-grid">
                        <!-- Exportar JSON -->
                        <div class="action-card">
                            <div class="action-card-title">
                                <i class="fa-solid fa-file-export" style="color: var(--color-accent);"></i> Respaldar Datos
                            </div>
                            <p>Descarga un archivo JSON de respaldo con todas tus transacciones, presupuestos y notas.</p>
                            <button class="btn btn-secondary" id="export-json-btn">
                                <i class="fa-solid fa-download"></i> Descargar JSON
                            </button>
                        </div>

                        <!-- Importar JSON -->
                        <div class="action-card">
                            <div class="action-card-title">
                                <i class="fa-solid fa-file-import" style="color: var(--color-warning);"></i> Restaurar Respaldo
                            </div>
                            <p>Sube un archivo JSON de respaldo para cargar datos guardados anteriormente.</p>
                            <div class="file-input-wrapper" style="width: 100%;">
                                <button class="btn btn-secondary" style="width: 100%;">
                                    <i class="fa-solid fa-upload"></i> Subir JSON
                                </button>
                                <input type="file" id="import-json-picker" accept=".json">
                            </div>
                        </div>

                        <!-- Exportar CSV -->
                        <div class="action-card">
                            <div class="action-card-title">
                                <i class="fa-solid fa-file-csv" style="color: var(--color-income);"></i> Exportar a Excel (CSV)
                            </div>
                            <p>Genera y descarga tus movimientos en formato CSV para usarlos en Google Sheets o Excel.</p>
                            <button class="btn btn-secondary" id="export-csv-btn">
                                <i class="fa-solid fa-file-excel"></i> Descargar CSV
                            </button>
                        </div>

                        <!-- Restablecer Todo -->
                        <div class="action-card" style="border-color: rgba(244, 63, 94, 0.2);">
                            <div class="action-card-title" style="color: var(--color-expense);">
                                <i class="fa-solid fa-triangle-exclamation"></i> Limpiar Todo
                            </div>
                            <p>Elimina de forma irreversible toda la información guardada en la aplicación.</p>
                            <button class="btn btn-secondary btn-danger" id="reset-all-btn">
                                <i class="fa-solid fa-trash-arrow-up"></i> Restablecer Aplicación
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Consejos y Educación Financiera -->
                <div class="content-card">
                    <h2><i class="fa-solid fa-lightbulb" style="color: var(--color-warning);"></i> Consejos para tu Balance</h2>
                    <p style="color:var(--text-secondary); font-size:0.9rem;">Prácticas recomendadas para mejorar tu salud financiera y rentabilizar tu tasa de ahorro:</p>
                    
                    <div style="display: flex; flex-direction: column; gap: 1rem; font-size: 0.9rem;">
                        <div style="display: flex; gap: 0.75rem;">
                            <i class="fa-solid fa-star" style="color: var(--color-warning); margin-top: 0.25rem;"></i>
                            <div>
                                <strong>La Regla 50/30/20:</strong> Destina el 50% de tus ingresos a necesidades básicas (alquiler, comida), el 30% a deseos personales (ocio, salidas) y ahorra un 20%.
                            </div>
                        </div>
                        <div style="display: flex; gap: 0.75rem;">
                            <i class="fa-solid fa-star" style="color: var(--color-warning); margin-top: 0.25rem;"></i>
                            <div>
                                <strong>Fondo de Emergencia:</strong> Tu primer objetivo de ahorro debe ser acumular el equivalente a 3 a 6 meses de tus gastos fijos indispensables.
                            </div>
                        </div>
                        <div style="display: flex; gap: 0.75rem;">
                            <i class="fa-solid fa-star" style="color: var(--color-warning); margin-top: 0.25rem;"></i>
                            <div>
                                <strong>Límites y Alertas:</strong> Revisa tu pestaña de <em>Presupuestos</em> regularmente. Fija límites un 10% más bajos de lo que sueles gastar para desafiarte a ahorrar más.
                            </div>
                        </div>
                        <div style="display: flex; gap: 0.75rem;">
                            <i class="fa-solid fa-star" style="color: var(--color-warning); margin-top: 0.25rem;"></i>
                            <div>
                                <strong>Registros diarios:</strong> Toma el hábito de anotar los egresos al instante de realizarlos para no perder de vista los "gastos hormiga".
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        <!-- PIE DE PÁGINA -->
        <footer class="app-footer">
            <p>&copy; 2026 Balance de Gastos. Creado para el control y análisis financiero personal local.</p>
        </footer>

        <!-- Toast Notifications -->
        <div class="toast-notification" id="toast-notification">
            <i class="fa-solid fa-circle-info" id="toast-icon"></i>
            <span id="toast-message">Mensaje de notificación</span>
        </div>

    </div>

    <!-- Grupo flotante: Notas + Calculadora (se mueven juntos) -->
    <div id="fabs-group">
        <!-- Botón de Notas Rápidas (arriba) -->
        <div id="notes-floating-btn" class="calc-fab notes-fab" title="Crear Nota Rápida" aria-label="Crear Nota Rápida">
            <i class="fa-solid fa-note-sticky"></i>
        </div>
        <!-- Botón de Calculadora (abajo) -->
        <div id="calc-floating-btn" class="calc-fab" title="Abrir Calculadora" aria-label="Abrir Calculadora">
            <i class="fa-solid fa-calculator"></i>
        </div>
    </div>

    <!-- Tarjeta Flotante de Nota Rápida (Papelito) -->
    <div id="quick-note-widget" class="sticky-note-card" style="display: none;">
        <div class="sticky-note-header" id="quick-note-header">
            <span><i class="fa-solid fa-pen-clip"></i> Nota Rápida</span>
            <button id="quick-note-close-btn" style="background: none; border: none; cursor: pointer; color: #78350f; font-size: 1rem; display: flex; align-items: center; padding: 2px;"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="sticky-note-body">
            <input type="text" id="quick-note-title" placeholder="Título (Opcional)...">
            <textarea id="quick-note-content" placeholder="Escribe tu recordatorio aquí..."></textarea>
            <button id="quick-note-add-btn">
                <i class="fa-solid fa-plus"></i> Agregar Nota
            </button>
        </div>
    </div>

    <!-- Tarjeta Flotante de la Calculadora -->
    <div id="calc-widget" class="calc-card" style="display: none;">
        <div class="calc-header" id="calc-header">
            <span><i class="fa-solid fa-calculator"></i> Calculadora</span>
            <button id="calc-close-btn" class="btn-icon" style="color: #fff; width: 24px; height: 24px;"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="calc-body">
            <input type="text" id="calc-display" readonly placeholder="0">
            <div class="calc-buttons">
                <button class="calc-btn action" data-val="C">C</button>
                <button class="calc-btn action" data-val="back"><i class="fa-solid fa-delete-left"></i></button>
                <button class="calc-btn action" data-val="/">/</button>
                <button class="calc-btn action" data-val="*">*</button>
                
                <button class="calc-btn number" data-val="7">7</button>
                <button class="calc-btn number" data-val="8">8</button>
                <button class="calc-btn number" data-val="9">9</button>
                <button class="calc-btn action" data-val="-">-</button>
                
                <button class="calc-btn number" data-val="4">4</button>
                <button class="calc-btn number" data-val="5">5</button>
                <button class="calc-btn number" data-val="6">6</button>
                <button class="calc-btn action" data-val="+">+</button>
                
                <button class="calc-btn number" data-val="1">1</button>
                <button class="calc-btn number" data-val="2">2</button>
                <button class="calc-btn number" data-val="3">3</button>
                <button class="calc-btn action equal" data-val="=">=</button>
                
                <button class="calc-btn number double" data-val="0">0</button>
                <button class="calc-btn number" data-val=".">.</button>
            </div>
        </div>
    </div>

    <!-- Chart.js CDN -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <!-- Lógica de Negocio y UI -->
    <script src="app.js"></script>

    <!-- PWA: Registro del Service Worker para uso offline -->
    <script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('./sw.js')
                    .then(reg => console.log('[PWA] Service Worker registrado:', reg.scope))
                    .catch(err => console.warn('[PWA] Error al registrar SW:', err));
            });
        }
    </script>
</body>
</html>
