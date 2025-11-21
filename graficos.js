// ========================================
// GRÁFICOS - JAVASCRIPT COMPLETO (6 GRÁFICOS)
// ========================================

document.addEventListener('DOMContentLoaded', function() {

    // ========================================
    // DADOS COMPARTILHADOS (SEUS DADOS ORIGINAIS)
    // ========================================
    
    const materias = [
        ['Engenharia de Software'],
        ['Desenvolvimento Web'], 
        ['Modelagem de', 'Banco de Dados'],
        ['Sistemas operacionais', 'e Redes de Computadores'], 
        ['Design Digital'], 
        ['Algoritmos', 'e Logica de Programação']
    ];
    
    // Labels simplificados para alguns gráficos
    const materiasSimples = [
        'Eng. Software',
        'Dev Web', 
        'Banco de Dados',
        'Sist. Operacionais', 
        'Design Digital', 
        'Algoritmos'
    ];
    
    const notas = [8.0, 2.5, 7.0, 8.0, 7.0, 4.0];
    
    const cores = [
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(255, 206, 86, 0.8)',
        'rgba(153, 102, 255, 0.8)',
        'rgba(255, 159, 64, 0.8)'
    ];
    
    const coresBorda = [
        'rgba(54, 162, 235, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
    ];

    // ========================================
    // GRÁFICO 1: BARRAS VERTICAIS
    // ========================================
    
    const ctxBarras = document.getElementById('graficoBarras');
    if (ctxBarras) {
        new Chart(ctxBarras.getContext('2d'), {
            type: 'bar',
            data: {
                labels: materias,
                datasets: [{
                    label: 'Nota Final (0-10)',
                    data: notas,
                    backgroundColor: cores,
                    borderColor: coresBorda,
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10,
                        title: { display: true, text: 'Nota', font: { size: 14 } }
                    },
                    x: {
                        title: { display: true, text: 'Matérias' }
                    }
                },
                plugins: {
                    legend: { display: true, position: 'top' },
                    title: { 
                        display: true, 
                        text: 'Comparação de Desempenho por Matéria', 
                        font: { size: 16 } 
                    }
                }
            }
        });
    }

    // ========================================
    // GRÁFICO 2: FUNIL (BARRAS HORIZONTAIS)
    // ========================================
    
    const ctxFunil = document.getElementById('graficoFunil');
    if (ctxFunil) {
        // Ordenar dados para o funil (maior para menor)
        const dadosCombinados = materias.map((materia, index) => ({
            materia: materia,
            nota: notas[index],
            cor: cores[index]
        })).sort((a, b) => b.nota - a.nota);

        const materiasFunil = dadosCombinados.map(d => d.materia);
        const notasFunil = dadosCombinados.map(d => d.nota);
        const coresFunil = dadosCombinados.map(d => d.cor);
        
        const maxNota = notasFunil[0];
        const paddingData = notasFunil.map(nota => (maxNota - nota) / 2);

        new Chart(ctxFunil.getContext('2d'), {
            type: 'bar',
            data: {
                labels: materiasFunil,
                datasets: [
                    {
                        label: 'Padding Esquerdo',
                        data: paddingData,
                        backgroundColor: 'rgba(0, 0, 0, 0)',
                        hoverBackgroundColor: 'rgba(0, 0, 0, 0)',
                        stack: 'Stack 0'
                    },
                    {
                        label: 'Nota',
                        data: notasFunil,
                        backgroundColor: coresFunil,
                        borderColor: '#1f2937',
                        borderWidth: 1,
                        stack: 'Stack 0',
                        borderRadius: 4
                    },
                    {
                        label: 'Padding Direito',
                        data: paddingData,
                        backgroundColor: 'rgba(0, 0, 0, 0)',
                        hoverBackgroundColor: 'rgba(0, 0, 0, 0)',
                        stack: 'Stack 0'
                    }
                ]
            },
            options: {
                responsive: true,
                indexAxis: 'y',
                barPercentage: 1.0,
                categoryPercentage: 1.0,
                plugins: {
                    legend: { display: false },
                    title: { 
                        display: true, 
                        text: 'Ranking de Notas (Maior → Menor)', 
                        font: { size: 16 } 
                    },
                    tooltip: {
                        filter: (tooltipItem) => tooltipItem.datasetIndex === 1,
                        callbacks: {
                            label: function(context) {
                                let materiaNome = context.chart.data.labels[context.dataIndex];
                                materiaNome = Array.isArray(materiaNome) ? materiaNome.join(' ') : materiaNome;
                                return `${materiaNome}: Nota ${context.parsed.x.toFixed(1)}`;
                            }
                        }
                    }
                },
                scales: {
                    x: { stacked: true, display: false, max: maxNota * 2 },
                    y: { 
                        stacked: true, 
                        grid: { display: false },
                        ticks: { color: '#374151', font: { size: 12, weight: '600' } }
                    }
                }
            }
        });
    }

    // ========================================
    // GRÁFICO 3: PIZZA
    // ========================================
    
    const ctxPizza = document.getElementById('graficoPizza');
    if (ctxPizza) {
        new Chart(ctxPizza.getContext('2d'), {
            type: 'pie',
            data: {
                labels: materias,
                datasets: [{
                    label: 'Nota',
                    data: notas,
                    backgroundColor: cores,
                    borderColor: '#fff',
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { display: true, position: 'right' },
                    title: { 
                        display: true, 
                        text: 'Proporção de Notas por Matéria', 
                        font: { size: 16 } 
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                label = Array.isArray(label) ? label.join(' ') : label;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed / total) * 100).toFixed(1);
                                return `${label}: Nota ${context.parsed.toFixed(1)} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    // ========================================
    // GRÁFICO 4: LINHA (NOVO)
    // ========================================
    
    const ctxLinha = document.getElementById('graficoLinha');
    if (ctxLinha) {
        new Chart(ctxLinha.getContext('2d'), {
            type: 'line',
            data: {
                labels: materiasSimples,
                datasets: [{
                    label: 'Notas do 1º Semestre',
                    data: notas,
                    borderColor: 'rgba(102, 126, 234, 1)',
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: cores,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 8,
                    pointHoverRadius: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10,
                        title: { display: true, text: 'Nota', font: { size: 14 } },
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    },
                    x: {
                        title: { display: true, text: 'Matérias' },
                        grid: { display: false }
                    }
                },
                plugins: {
                    legend: { display: true, position: 'top' },
                    title: { 
                        display: true, 
                        text: 'Evolução das Notas por Matéria', 
                        font: { size: 16 } 
                    }
                }
            }
        });
    }

    // ========================================
    // GRÁFICO 5: ROSCA / DOUGHNUT (NOVO)
    // ========================================
    
    const ctxRosca = document.getElementById('graficoRosca');
    if (ctxRosca) {
        new Chart(ctxRosca.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: materias,
                datasets: [{
                    label: 'Nota',
                    data: notas,
                    backgroundColor: cores,
                    borderColor: '#fff',
                    borderWidth: 3,
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                cutout: '55%',
                plugins: {
                    legend: { display: true, position: 'right' },
                    title: { 
                        display: true, 
                        text: 'Distribuição das Notas (Rosca)', 
                        font: { size: 16 } 
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                label = Array.isArray(label) ? label.join(' ') : label;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed / total) * 100).toFixed(1);
                                return `${label}: Nota ${context.parsed.toFixed(1)} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    // ========================================
    // GRÁFICO 6: RADAR (NOVO)
    // ========================================
    
    const ctxRadar = document.getElementById('graficoRadar');
    if (ctxRadar) {
        new Chart(ctxRadar.getContext('2d'), {
            type: 'radar',
            data: {
                labels: materiasSimples,
                datasets: [{
                    label: 'Notas 1º Semestre',
                    data: notas,
                    backgroundColor: 'rgba(102, 126, 234, 0.3)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 3,
                    pointBackgroundColor: cores,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 10,
                        ticks: { stepSize: 2, backdropColor: 'transparent' },
                        grid: { color: 'rgba(0,0,0,0.1)' },
                        pointLabels: { 
                            font: { size: 12, weight: '600' }, 
                            color: '#374151' 
                        }
                    }
                },
                plugins: {
                    legend: { display: true, position: 'top' },
                    title: { 
                        display: true, 
                        text: 'Visão Geral do Desempenho', 
                        font: { size: 16 } 
                    }
                }
            }
        });
    }

});