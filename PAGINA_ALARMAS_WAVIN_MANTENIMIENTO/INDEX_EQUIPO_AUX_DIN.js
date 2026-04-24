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
        console.log("¡SCADA EN PRODUCCIÓN: NOMBRES DINÁMICOS ACTIVADOS!");
        setInterval(this.actualizarReloj, 1000); this.actualizarReloj(); 

        // Rellenar Silos base visualmente
        for(let i=1; i<=12; i++) { this.miJsonMaestro["PS" + i] = { nombre: "Silo " + i, valorActual: 0, presion: 0, detalle: "Esperando PLC..." }; }
        
        // --- AQUÍ CAMBIÓ LA LÓGICA DE LAS BOMBAS ---
        // Puedes cambiar estos 4 nombres por los que más uses, para que aparezcan por defecto en pantalla.
        let fallasPorDefecto = ["Temperatura", "Vibracion", "Presion", "Falla_General"]; 
        for(let i=1; i<=13; i++) { 
            let id = i < 10 ? '0'+i : i; 
            let objFallas = {}; 
            fallasPorDefecto.forEach(f => objFallas[f] = 0); 
            this.auxBombas[id] = { fallas: objFallas, enFalla: false }; 
        }

        // Motor de Gráficas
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
        // RECEPTOR DE DATOS DE NODE-RED
        // =========================================================
        uibuilder.onChange('msg', (nuevoMensaje) => {
            if (!nuevoMensaje.payload) return; 
            
            for (let idVariable in nuevoMensaje.payload) {
                
                let dato = nuevoMensaje.payload[idVariable];
                let valor = Number(dato.valorActual);
                let hayFalla = dato.estado === true;
                let textoFalla = dato.detalle || "Falla genérica";
                let nombreLegible = dato.nombre || idVariable; 

                // 1. PESO DE SILOS (Ej: PS1)
                if (idVariable.startsWith("PS")) {
                    this.miJsonMaestro[idVariable].valorActual = valor;
                    this.miJsonMaestro[idVariable].nombre = nombreLegible;
                    if (hayFalla) this.lanzarNotificacion("⚠️ " + nombreLegible, textoFalla, false);
                }

                // 2. PRESIÓN DE SILOS (Ej: PR1)
                else if (idVariable.startsWith("PR")) {
                    let idSiloAsociado = idVariable.replace("PR", "PS"); 
                    this.miJsonMaestro[idSiloAsociado].presion = valor;
                    if (hayFalla || valor > 15) this.lanzarNotificacion("🔥 " + this.miJsonMaestro[idSiloAsociado].nombre, `SOBREPRESIÓN: ${valor} PSI`, true);
                }

                // --- AQUÍ ESTÁ EL CÓDIGO NUEVO PARA LAS BOMBAS ---
                // 3. BOMBAS (Ej: B01_Temperatura, B05_PresionAceite, B12_Fuga)
                else if (idVariable.startsWith("B") && idVariable.includes("_")) {
                    let partes = idVariable.split("_");
                    let numeroBomba = partes[0].replace("B", ""); // Extrae "01"
                    
                    // Une el resto del nombre por si pusiste algo como B01_Alta_Temperatura
                    let tipoFalla = partes.slice(1).join("_"); 

                    if (this.auxBombas[numeroBomba] !== undefined) {
                        
                        // Guardamos el estado anterior para saber si es un flanco de subida
                        let estadoViejo = this.auxBombas[numeroBomba].fallas[tipoFalla] || 0;
                        
                        // Sobrescribimos o creamos el nuevo tipo de falla dinámicamente
                        this.auxBombas[numeroBomba].fallas[tipoFalla] = hayFalla ? 1 : 0;
                        
                        // Revisamos si alguna de TODAS las fallas de esta bomba está encendida
                        let valoresFallas = Object.values(this.auxBombas[numeroBomba].fallas);
                        this.auxBombas[numeroBomba].enFalla = valoresFallas.includes(1);
                        
                        // Lanzamos alarma solo si acaba de ocurrir la falla (0 a 1)
                        if (estadoViejo === 0 && hayFalla) {
                            this.lanzarNotificacion(`💧 Bomba ${numeroBomba}`, `Alarma: ${tipoFalla} (${textoFalla})`, false);
                        }
                    }
                }

                // 4. ANALÓGICOS (Ej: AN1)
                else if (idVariable.startsWith("AN")) {
                    this.auxAnalogicos[idVariable] = { nombre: nombreLegible, valorActual: valor };
                    if (hayFalla) this.lanzarNotificacion("📈 " + nombreLegible, textoFalla, false);
                }

                // 5. EQUIPOS AUXILIARES DINÁMICOS (Ej: "NBCTE")
                else {
                    let viejoEstado = this.auxDigitales[idVariable] ? this.auxDigitales[idVariable].estado : false;
                    
                    this.auxDigitales[idVariable] = {
                        nombre: nombreLegible,
                        valorActual: valor,
                        estado: hayFalla,
                        detalle: textoFalla
                    };

                    if (!viejoEstado && hayFalla) {
                        this.lanzarNotificacion(`🔴 ${idVariable}`, textoFalla, false);
                    }
                }
            }
        });
    }
});
app.mount('#app');