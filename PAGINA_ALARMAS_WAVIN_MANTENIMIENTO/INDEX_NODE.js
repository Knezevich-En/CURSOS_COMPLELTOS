const app = Vue.createApp({
    data() {
        return {
            paginaActual: 'silos', 
            horaActualSistema: '00:00:00',
            
            notificaciones: [],
            alarmaIntrusivaActiva: false,
            datosAlarmaIntrusiva: { equipo: '', falla: '' },
            equiposSilenciados: {}, 
            
            miJsonMaestro: {},
            auxAnalogicos: {},
            auxDigitales: {},
            auxBombas: {},

            estructuraModulos: { "IW0": 10, "IW2": 14, "IW4": 11, "IW6": 14, "IW8": 4, "IW10": 4, "ALARMAS_CHILLER": 7 },

            limitesSilos: {
                "PS1": { alerta: 80, critico: 40 }, "PS2": { alerta: 100, critico: 50 },
                "PS3": { alerta: 120, critico: 60 }, "PS4": { alerta: 50, critico: 20 },
                "PS5": { alerta: 200, critico: 100 }, "PS6": { alerta: 300, critico: 150 },
                "PS7": { alerta: 90, critico: 30 }, "PS8": { alerta: 150, critico: 50 },
                "PS9": { alerta: 100, critico: 40 }, "PS10": { alerta: 40, critico: 10 },
                "PS11": { alerta: 60, critico: 20 }, "PS12": { alerta: 80, critico: 30 }
            }
        }
    },
    computed: {
        contadorCriticas() { return this.notificaciones.filter(n => n.esCritica).length; }
    },
    methods: {
        cambiarPagina(nuevaPagina) {
            this.paginaActual = nuevaPagina;
            if(nuevaPagina === 'silos') setTimeout(() => { if(window.chartTendencia) window.chartTendencia.update(); }, 100);
        },
        analizarEstado(idSilo, pesoActual) {
            let limites = this.limitesSilos[idSilo] || { alerta: 20, critico: 10 };
            if (pesoActual <= limites.critico) return { texto: 'Peso Crítico', color: '#fba19b', icono: '⚠️' }; 
            if (pesoActual <= limites.alerta) return { texto: 'Peso Límite', color: '#ffd166', icono: '⚡' }; 
            return { texto: 'Peso Óptimo', color: '#06d6a0', icono: '✅' }; 
        },
        analizarPresion(psi) {
            if (psi > 15) return { color: '#ef4444' }; 
            if (psi >= 12) return { color: '#eab308' }; 
            return { color: '#38bdf8' }; 
        },
        calcularPorcentajePresion(psi) { return psi > 20 ? 100 : (psi / 20) * 100; },
        
        lanzarNotificacion(nombreEquipo, detalleFalla, esCritica = false) {
            if (this.equiposSilenciados[nombreEquipo]) {
                if (Date.now() < this.equiposSilenciados[nombreEquipo]) return; 
                else delete this.equiposSilenciados[nombreEquipo]; 
            }
            const idUnica = nombreEquipo + "-" + Date.now(); 
            this.notificaciones.unshift({ id: idUnica, hora: this.horaActualSistema, nombre: nombreEquipo, texto: detalleFalla, esCritica: esCritica });

            if (esCritica && !this.alarmaIntrusivaActiva) {
                this.datosAlarmaIntrusiva = { equipo: nombreEquipo, falla: detalleFalla };
                this.alarmaIntrusivaActiva = true;
            }
        },
        silenciarAlarma(equipo, minutos) {
            const tiempoMilisegundos = minutos * 60 * 1000;
            this.equiposSilenciados[equipo] = Date.now() + tiempoMilisegundos;
            this.alarmaIntrusivaActiva = false; 
            this.notificaciones.unshift({ id: "SISTEMA-" + Date.now(), hora: this.horaActualSistema, nombre: "🛡️ SISTEMA", texto: `Equipo ${equipo} silenciado por ${minutos} min.`, esCritica: false });
        },
        reconocerAlarmaIntrusiva() { this.alarmaIntrusivaActiva = false; },
        cerrarNotificacion(idParaBorrar) { this.notificaciones = this.notificaciones.filter(alerta => alerta.id !== idParaBorrar); },
        limpiarTodasAlarmas() { this.notificaciones = []; this.alarmaIntrusivaActiva = false; },
        actualizarReloj() {
            const ahora = new Date();
            this.horaActualSistema = ahora.getHours().toString().padStart(2, '0') + ':' + ahora.getMinutes().toString().padStart(2, '0') + ':' + ahora.getSeconds().toString().padStart(2, '0');
        }
    },
    mounted() {
        console.log("¡SCADA EN PRODUCCIÓN: MODO ENRUTADOR ACTIVADO!");
        setInterval(this.actualizarReloj, 1000); this.actualizarReloj(); 

        // 1. Inicializar todas las variables en pantalla (0 o Normal) para evitar errores si Node-RED tarda en enviar datos
        for(let modulo in this.estructuraModulos) { this.auxDigitales[modulo] = new Array(this.estructuraModulos[modulo]).fill(0); }
        for(let i=1; i<=6; i++) { this.auxAnalogicos["AN" + i] = 0; }
        for(let i=1; i<=12; i++) { this.miJsonMaestro["PS" + i] = { nombre: "Silo " + i, valorActual: 0, presion: 0, detalle: "Esperando PLC..." }; }
        
        let fallasTipicas = ["Sobrecarga", "Vibracion", "Cavitacion", "Sello"];
        for(let i=1; i<=13; i++) { 
            let id = i < 10 ? '0'+i : i; 
            let objFallas = {}; 
            fallasTipicas.forEach(f => objFallas[f] = 0); 
            this.auxBombas[id] = { fallas: objFallas, enFalla: false }; 
        }

        // 2. Motor de Gráficas: Toma una "fotografía" de los datos cada 3 segundos y los grafica
        const ctx = document.getElementById('graficaSilos').getContext('2d');
        const paletaColores = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#06b6d4', '#0ea5e9', '#3b82f6', '#8b5cf6', '#d946ef'];
        let lineasGrafica = [];
        for (let i = 1; i <= 12; i++) { lineasGrafica.push({ label: 'Silo ' + (i<10?'0'+i:i), data: [], borderColor: paletaColores[i-1], backgroundColor: 'transparent', borderWidth: 2, tension: 0, pointRadius: 2 }); }
        window.chartTendencia = new Chart(ctx, { type: 'line', data: { labels: [], datasets: lineasGrafica }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#94a3b8' } } }, scales: { x: { ticks: { color: '#64748b' }, grid: { color: '#334155' } }, y: { ticks: { color: '#64748b' }, grid: { color: '#334155' }, beginAtZero: true } } } });

        setInterval(() => {
            window.chartTendencia.data.labels.push(this.horaActualSistema);
            for (let i = 1; i <= 12; i++) {
                let valor = this.miJsonMaestro["PS" + i] ? this.miJsonMaestro["PS" + i].valorActual : 0;
                window.chartTendencia.data.datasets[i - 1].data.push(valor);
                if (window.chartTendencia.data.datasets[i - 1].data.length > 15) window.chartTendencia.data.datasets[i - 1].data.shift();
            }
            if (window.chartTendencia.data.labels.length > 15) window.chartTendencia.data.labels.shift();
            if(this.paginaActual === 'silos') window.chartTendencia.update();
        }, 3000);

        // =========================================================
        // 3. EL ENRUTADOR: RECEPTOR DE MENSAJES INDIVIDUALES DE NODE-RED
        // =========================================================
        uibuilder.onChange('msg', (nuevoMensaje) => {
            if (!nuevoMensaje.payload) return; 
            
            // Recorremos todas las llaves que lleguen en el payload (Ej: "PS1", "PR3", "IW0_5")
            for (let idVariable in nuevoMensaje.payload) {
                let dato = nuevoMensaje.payload[idVariable];
                let valor = parseFloat(dato.valorActual);
                let hayFalla = dato.estado === true; // Leemos la lógica de alarma que programaste en Node-RED
                let textoFalla = dato.detalle || "Falla detectada";

                // --- CASO 1: PESO DE SILO (Inicia con PS, ej: PS1) ---
                if (idVariable.startsWith("PS")) {
                    this.miJsonMaestro[idVariable].valorActual = valor;
                    this.miJsonMaestro[idVariable].nombre = dato.nombre;
                    if (hayFalla) this.lanzarNotificacion("⚠️ " + dato.nombre, textoFalla, false);
                }

                // --- CASO 2: PRESIÓN DE SILO (Inicia con PR, ej: PR1) ---
                else if (idVariable.startsWith("PR")) {
                    let idSiloAsociado = idVariable.replace("PR", "PS"); // Transforma PR1 en PS1
                    this.miJsonMaestro[idSiloAsociado].presion = valor;
                    if (hayFalla || valor > 15) this.lanzarNotificacion("🔥 " + this.miJsonMaestro[idSiloAsociado].nombre, `SOBREPRESIÓN: ${valor} PSI`, true);
                }

                // --- CASO 3: ANALÓGICOS (Inicia con AN, ej: AN1) ---
                else if (idVariable.startsWith("AN")) {
                    this.auxAnalogicos[idVariable] = valor;
                    if (hayFalla) this.lanzarNotificacion("📈 Sensor " + idVariable, textoFalla, false);
                }

                // --- CASO 4: ALARMAS DIGITALES (Contiene guion bajo, ej: IW0_3) ---
                else if (idVariable.includes("_") && idVariable.startsWith("IW") || idVariable.startsWith("ALARMAS")) {
                    let partes = idVariable.split("_"); 
                    let nombreModulo = partes[0]; // Ej: "IW0"
                    
                    // Si el módulo existe en nuestra estructura
                    if (this.auxDigitales[nombreModulo] !== undefined) {
                        let canal = parseInt(partes[1]); // Ej: 3
                        this.auxDigitales[nombreModulo][canal] = valor; // Escribe el 0 o 1
                        if (hayFalla && valor === 1) this.lanzarNotificacion(`🔴 ${nombreModulo} - Canal ${canal}`, textoFalla, false);
                    }
                }

                // --- CASO 5: BOMBAS (Inicia con B, ej: B01_Vibracion) ---
                else if (idVariable.startsWith("B") && idVariable.includes("_")) {
                    let partes = idVariable.split("_");
                    let numeroBomba = partes[0].replace("B", ""); // Ej: "01"
                    let tipoFalla = partes[1]; // Ej: "Vibracion"

                    if (this.auxBombas[numeroBomba] !== undefined && this.auxBombas[numeroBomba].fallas[tipoFalla] !== undefined) {
                        this.auxBombas[numeroBomba].fallas[tipoFalla] = valor;
                        
                        // Revisar si la bomba tiene al menos un 1 para colorear la tarjeta de rojo
                        let valoresFallas = Object.values(this.auxBombas[numeroBomba].fallas);
                        this.auxBombas[numeroBomba].enFalla = valoresFallas.includes(1);

                        if (hayFalla && valor === 1) this.lanzarNotificacion(`💧 Bomba ${numeroBomba}`, `Falla: ${tipoFalla}`, false);
                    }
                }
            }
        });
    }
});
app.mount('#app');