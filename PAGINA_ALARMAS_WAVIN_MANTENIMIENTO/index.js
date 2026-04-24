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
            auxBombas: {}, // <--- Empieza totalmente vacío

            // Diccionario maestro de límites de silos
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
        console.log("¡SCADA EN PRODUCCIÓN: MODO DINÁMICO!");
        setInterval(this.actualizarReloj, 1000); this.actualizarReloj(); 

        // Rellenar Silos base visualmente para que la pantalla 1 no se vea vacía
        for(let i=1; i<=12; i++) { this.miJsonMaestro["PS" + i] = { nombre: "Silo " + (i<10?'0'+i:i), valorActual: 0, presion: 0, detalle: "Esperando PLC..." }; }
        
        // BORRAMOS LA GENERACIÓN DE BOMBAS FALSAS. Ahora se crearán cuando llegue el dato de Node-RED.

        // Gráfica
        const ctx = document.getElementById('graficaSilos').getContext('2d');
        const paletaColores = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#06b6d4', '#0ea5e9', '#3b82f6', '#8b5cf6', '#d946ef'];
        let lineasGrafica = [];
        for (let i = 1; i <= 12; i++) { lineasGrafica.push({ label: 'Silo ' + (i<10?'0'+i:i), data: [], borderColor: paletaColores[i-1], backgroundColor: 'transparent', borderWidth: 2, tension: 0.2, pointRadius: 1 }); }
        window.chartTendencia = new Chart(ctx, { type: 'line', data: { labels: [], datasets: lineasGrafica }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#94a3b8' } } }, scales: { x: { ticks: { color: '#64748b', maxTicksLimit: 10 }, grid: { color: '#334155' } }, y: { ticks: { color: '#64748b' }, grid: { color: '#334155' }, beginAtZero: true } } } });

        setInterval(() => {
            window.chartTendencia.data.labels.push(this.horaActualSistema);
            for (let i = 1; i <= 12; i++) {
                let valor = this.miJsonMaestro["PS" + i] ? this.miJsonMaestro["PS" + i].valorActual : 0;
                window.chartTendencia.data.datasets[i - 1].data.push(valor);
                if (window.chartTendencia.data.datasets[i - 1].data.length > 50) window.chartTendencia.data.datasets[i - 1].data.shift();
            }
            if (window.chartTendencia.data.labels.length > 50) window.chartTendencia.data.labels.shift();
            if(this.paginaActual === 'silos') window.chartTendencia.update();
        }, 10000);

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
                    let sensorViejo = this.miJsonMaestro[idVariable];
                    let limites = this.limitesSilos[idVariable] || { alerta: 20, critico: 10 };

                    this.miJsonMaestro[idVariable].valorActual = valor;
                    this.miJsonMaestro[idVariable].nombre = nombreLegible;
                    
                    // Lógica Flanco de Subida: Si antes estaba bien (o no existía) y AHORA está por debajo del límite crítico
                    if ((!sensorViejo || sensorViejo.valorActual > limites.critico) && valor <= limites.critico) {
                        // CAMBIO: Puse 'true' al final para que el peso crítico TAMBIÉN dispare el Pop-up
                        this.lanzarNotificacion("⚠️ " + nombreLegible, textoFalla, true); 
                    }
                }

                // 2. PRESIÓN DE SILOS (Ej: PR1)
                else if (idVariable.startsWith("PR")) {
                    let idSiloAsociado = idVariable.replace("PR", "PS"); 
                    let presionVieja = this.miJsonMaestro[idSiloAsociado].presion;
                    
                    this.miJsonMaestro[idSiloAsociado].presion = valor;
                    
                    if ((!presionVieja || presionVieja <= 15) && valor > 15) {
                        this.lanzarNotificacion("🔥 " + this.miJsonMaestro[idSiloAsociado].nombre, `SOBREPRESIÓN: ${valor} PSI`, true);
                    }
                }

                // 3. BOMBAS DINÁMICAS (Ej: B01_Temperatura)
                else if (idVariable.startsWith("B") && idVariable.includes("_")) {
                    let partes = idVariable.split("_");
                    let numeroBomba = partes[0].replace("B", ""); 
                    let tipoFalla = partes.slice(1).join("_"); 

                    // Si la bomba no existe en la memoria, la creamos en el momento
                    if (this.auxBombas[numeroBomba] === undefined) {
                        this.auxBombas[numeroBomba] = { fallas: {}, enFalla: false };
                    }

                    let estadoViejo = this.auxBombas[numeroBomba].fallas[tipoFalla] || 0;
                    this.auxBombas[numeroBomba].fallas[tipoFalla] = hayFalla ? 1 : 0;
                    
                    let valoresFallas = Object.values(this.auxBombas[numeroBomba].fallas);
                    this.auxBombas[numeroBomba].enFalla = valoresFallas.includes(1);
                    
                    // Alarma de bomba (se va al cuadro de diagnóstico silencioso -> 'false')
                    if (estadoViejo === 0 && hayFalla) {
                        this.lanzarNotificacion(`💧 Bomba ${numeroBomba}`, `Alarma: ${tipoFalla} (${textoFalla})`, false);
                    }
                }

                // 4. ANALÓGICOS Y AUXILIARES DIGITALES DINÁMICOS
                else if (idVariable.startsWith("AN")) {
                    let estadoViejoSensor = this.auxAnalogicos[idVariable] ? this.auxAnalogicos[idVariable].estado : false;
                    this.auxAnalogicos[idVariable] = { nombre: nombreLegible, valorActual: valor, estado: hayFalla };
                    if (!estadoViejoSensor && hayFalla) this.lanzarNotificacion("📈 " + nombreLegible, textoFalla, false);
                }
                else {
                    let viejoEstado = this.auxDigitales[idVariable] ? this.auxDigitales[idVariable].estado : false;
                    this.auxDigitales[idVariable] = { nombre: nombreLegible, valorActual: valor, estado: hayFalla, detalle: textoFalla };
                    if (!viejoEstado && hayFalla) this.lanzarNotificacion(`🔴 ${idVariable}`, textoFalla, false);
                }
            }
        });
    }
});
app.mount('#app');