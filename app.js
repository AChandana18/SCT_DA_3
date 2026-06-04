// ===== HR Attrition Interactive Report =====
(() => {
    let charts = {};
    let filtered = [];
    let tableSortCol = 'attrition', tableSortAsc = true;

    // ===== Theme =====
    function loadTheme() {
        if (localStorage.getItem('hr-theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.querySelector('#themeToggle i').className = 'fas fa-sun';
        }
    }
    function toggleTheme() {
        const d = document.documentElement.getAttribute('data-theme') === 'dark';
        document.documentElement.setAttribute('data-theme', d ? 'light' : 'dark');
        localStorage.setItem('hr-theme', d ? 'light' : 'dark');
        document.querySelector('#themeToggle i').className = d ? 'fas fa-moon' : 'fas fa-sun';
        setDefaults();
        refreshCharts();
    }

    // ===== Chart Defaults =====
    function cc() {
        const d = document.documentElement.getAttribute('data-theme') === 'dark';
        return {
            grid: d ? 'rgba(148,163,184,.1)' : 'rgba(0,0,0,.05)',
            text: d ? '#94a3b8' : '#64748b',
            tBg: d ? '#1e293b' : '#fff',
            tText: d ? '#f1f5f9' : '#1e293b',
            tBorder: d ? '#334155' : '#e2e8f0',
        };
    }
    function setDefaults() {
        const c = cc();
        Chart.defaults.font.family = "'Segoe UI',system-ui,sans-serif";
        Chart.defaults.font.size = 12;
        Chart.defaults.color = c.text;
        Chart.defaults.plugins.tooltip.backgroundColor = c.tBg;
        Chart.defaults.plugins.tooltip.titleColor = c.tText;
        Chart.defaults.plugins.tooltip.bodyColor = c.tText;
        Chart.defaults.plugins.tooltip.borderColor = c.tBorder;
        Chart.defaults.plugins.tooltip.borderWidth = 1;
        Chart.defaults.plugins.tooltip.cornerRadius = 8;
        Chart.defaults.plugins.tooltip.padding = 10;
        Chart.defaults.plugins.legend.labels.usePointStyle = true;
    }
    function sc() {
        const c = cc();
        return {
            x: { grid: { display: false }, ticks: { color: c.text } },
            y: { grid: { color: c.grid }, ticks: { color: c.text }, beginAtZero: true },
        };
    }
    function destroy(k) { if (charts[k]) { charts[k].destroy(); charts[k] = null; } }

    const COLORS = {
        primary: '#6366f1', red: '#ef4444', green: '#10b981', orange: '#f59e0b',
        blue: '#3b82f6', purple: '#8b5cf6', pink: '#ec4899', cyan: '#06b6d4',
        palette: ['#6366f1', '#ef4444', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4'],
    };

    // ===== Filters =====
    function getFilters() {
        return {
            department: document.getElementById('filterDept').value,
            ageGroup: document.getElementById('filterAge').value,
            gender: document.getElementById('filterGender').value,
            marital: document.getElementById('filterMarital').value,
            overtime: document.getElementById('filterOvertime').value,
            travel: document.getElementById('filterTravel').value,
            salaryBand: document.getElementById('filterSalary').value,
        };
    }
    function resetFilters() {
        document.querySelectorAll('.filter-item select').forEach(s => s.value = 'all');
        refresh();
    }

    // ===== KPIs =====
    function updateKPIs(employees) {
        const k = HRData.kpis(employees);
        animV('kpiTotal', k.total);
        animV('kpiLeft', k.left);
        document.getElementById('kpiRate').textContent = k.rate + '%';
        document.getElementById('kpiSat').textContent = k.avgSat + '/5';
        document.getElementById('kpiIncome').textContent = '$' + k.avgIncome.toLocaleString();
        document.getElementById('kpiTenure').textContent = k.avgTenure;
        document.getElementById('kpiWLB').textContent = k.avgWLB + '/5';
        document.getElementById('kpiOT').textContent = k.overtimePct + '%';
        document.getElementById('filterCount').textContent =
            `Showing ${employees.length} of ${HRData.ALL_EMPLOYEES.length} employees`;
    }
    function animV(id, target) {
        const el = document.getElementById(id);
        const start = parseInt(el.textContent.replace(/[^0-9]/g, '')) || 0;
        const dur = 500, t0 = performance.now();
        function tick(now) {
            const p = Math.min((now - t0) / dur, 1);
            el.textContent = Math.floor(start + (target - start) * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // ===== Charts =====
    function createDeptChart(emps) {
        const ctx = document.getElementById('deptChart').getContext('2d');
        destroy('dept');
        const d = HRData.attritionByField(emps, 'department');
        charts.dept = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels.map(l => l.length > 12 ? l.substring(0, 12) + '..' : l),
                datasets: [
                    { label: 'Stayed', data: d.labels.map((_, i) => d.total[i] - d.left[i]), backgroundColor: COLORS.green + '30', borderColor: COLORS.green, borderWidth: 2, borderRadius: 6 },
                    { label: 'Left', data: d.left, backgroundColor: COLORS.red + '30', borderColor: COLORS.red, borderWidth: 2, borderRadius: 6 },
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: { ...sc(), x: { ...sc().x, stacked: true }, y: { ...sc().y, stacked: true } },
                plugins: { legend: { position: 'top' } },
            }
        });
    }

    function createAgeChart(emps) {
        const ctx = document.getElementById('ageChart').getContext('2d');
        destroy('age');
        const d = HRData.attritionByField(emps, 'ageGroup');
        charts.age = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'Attrition Rate (%)',
                    data: d.rates,
                    backgroundColor: d.rates.map(r => r > 25 ? COLORS.red + '25' : r > 18 ? COLORS.orange + '25' : COLORS.green + '25'),
                    borderColor: d.rates.map(r => r > 25 ? COLORS.red : r > 18 ? COLORS.orange : COLORS.green),
                    borderWidth: 2, borderRadius: 8,
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: { ...sc(), y: { ...sc().y, ticks: { ...sc().y.ticks, callback: v => v + '%' } } },
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => `Attrition: ${c.parsed.y}%` } } },
            }
        });
    }

    function createFactorsChart(emps) {
        const ctx = document.getElementById('factorsChart').getContext('2d');
        destroy('factors');
        const factors = HRData.correlationFactors(emps).slice(0, 10);
        const baseRate = emps.length > 0 ? (emps.filter(e => e.attrition === 'Yes').length / emps.length * 100).toFixed(1) : 0;

        charts.factors = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: factors.map(f => f.name),
                datasets: [{
                    label: 'Attrition Rate (%)',
                    data: factors.map(f => f.rate),
                    backgroundColor: factors.map(f => f.rate > 30 ? COLORS.red + '25' : f.rate > 20 ? COLORS.orange + '25' : COLORS.blue + '25'),
                    borderColor: factors.map(f => f.rate > 30 ? COLORS.red : f.rate > 20 ? COLORS.orange : COLORS.blue),
                    borderWidth: 2, borderRadius: 6,
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, indexAxis: 'y',
                scales: {
                    x: { grid: { color: cc().grid }, ticks: { color: cc().text, callback: v => v + '%' }, beginAtZero: true },
                    y: { grid: { display: false }, ticks: { color: cc().text, font: { size: 11 } } },
                },
                plugins: {
                    legend: { display: false },
                    tooltip: { callbacks: { label: c => `Attrition: ${c.parsed.x}% (baseline: ${baseRate}%)` } },
                    annotation: {
                        annotations: {
                            baseline: { type: 'line', xMin: baseRate, xMax: baseRate, borderColor: COLORS.purple, borderWidth: 2, borderDash: [5, 5] }
                        }
                    }
                },
            }
        });
    }

    function createSalaryChart(emps) {
        const ctx = document.getElementById('salaryChart').getContext('2d');
        destroy('salary');
        const d = HRData.incomeVsAttrition(emps);
        charts.salary = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: d.labels.map((l, i) => `${l} (${d.data[i]}%)`),
                datasets: [{
                    data: d.data,
                    backgroundColor: [COLORS.red + '60', COLORS.orange + '60', COLORS.blue + '60', COLORS.green + '60'],
                    borderColor: [COLORS.red, COLORS.orange, COLORS.blue, COLORS.green],
                    borderWidth: 2, hoverOffset: 8,
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, cutout: '55%',
                plugins: {
                    legend: { position: 'bottom', labels: { padding: 12 } },
                    tooltip: { callbacks: { label: c => `Attrition Rate: ${c.parsed}% (${d.counts[c.dataIndex]} employees)` } },
                },
            }
        });
    }

    function createSatAttritionChart(emps) {
        const ctx = document.getElementById('satAttritionChart').getContext('2d');
        destroy('satAttrition');
        const d = HRData.attritionBySatisfaction(emps);
        const colors = [COLORS.red, COLORS.orange, COLORS.blue, COLORS.purple];
        charts.satAttrition = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['1 (Low)', '2', '3', '4', '5 (High)'],
                datasets: d.map((ds, i) => ({
                    label: ds.label, data: ds.rates,
                    borderColor: colors[i], backgroundColor: colors[i] + '10',
                    borderWidth: 2, tension: 0.3, fill: false,
                    pointRadius: 5, pointHoverRadius: 8, pointBackgroundColor: colors[i],
                }))
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: { ...sc(), y: { ...sc().y, ticks: { ...sc().y.ticks, callback: v => v + '%' } } },
                plugins: {
                    legend: { position: 'top', labels: { font: { size: 11 } } },
                    tooltip: { callbacks: { label: c => `${c.dataset.label}: ${c.parsed.y}%` } },
                },
            }
        });
    }

    function createTenureChart(emps) {
        const ctx = document.getElementById('tenureChart').getContext('2d');
        destroy('tenure');
        const d = HRData.tenureDistribution(emps);
        charts.tenure = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [
                    { label: 'Stayed', data: d.stayed, backgroundColor: COLORS.green + '30', borderColor: COLORS.green, borderWidth: 2, borderRadius: 6 },
                    { label: 'Left', data: d.left, backgroundColor: COLORS.red + '30', borderColor: COLORS.red, borderWidth: 2, borderRadius: 6 },
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: { ...sc(), x: { ...sc().x, stacked: true }, y: { ...sc().y, stacked: true } },
                plugins: { legend: { position: 'top' } },
            }
        });
    }

    function createSmallChart(canvasId, key, field, emps) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        destroy(key);
        const d = HRData.attritionByField(emps, field);
        charts[key] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels,
                datasets: [{
                    label: 'Attrition Rate (%)', data: d.rates,
                    backgroundColor: d.rates.map(r => r > 25 ? COLORS.red + '25' : r > 18 ? COLORS.orange + '25' : COLORS.green + '25'),
                    borderColor: d.rates.map(r => r > 25 ? COLORS.red : r > 18 ? COLORS.orange : COLORS.green),
                    borderWidth: 2, borderRadius: 8,
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: { ...sc(), y: { ...sc().y, ticks: { ...sc().y.ticks, callback: v => v + '%' } } },
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => `Attrition: ${c.parsed.y}% (${d.total[c.dataIndex]} employees)` } } },
            }
        });
    }

    function createOvertimeChart(emps) {
        const ctx = document.getElementById('overtimeChart').getContext('2d');
        destroy('overtime');
        const d = HRData.attritionByField(emps, 'overTime');
        charts.overtime = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: d.labels.map(l => l === 'Yes' ? 'Overtime: Yes' : 'Overtime: No'),
                datasets: [
                    { label: 'Stayed', data: d.labels.map((_, i) => d.total[i] - d.left[i]), backgroundColor: COLORS.green + '30', borderColor: COLORS.green, borderWidth: 2, borderRadius: 8 },
                    { label: 'Left', data: d.left, backgroundColor: COLORS.red + '30', borderColor: COLORS.red, borderWidth: 2, borderRadius: 8 },
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: sc(),
                plugins: { legend: { position: 'top' } },
            }
        });
    }

    function createSatDistChart(emps) {
        const ctx = document.getElementById('satDistChart').getContext('2d');
        destroy('satDist');
        const d = HRData.satisfactionDistribution(emps);
        const colors = [COLORS.red, COLORS.orange, COLORS.blue, COLORS.purple];
        charts.satDist = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['1 (Low)', '2', '3', '4', '5 (High)'],
                datasets: d.map((ds, i) => ({
                    label: ds.label, data: ds.data,
                    backgroundColor: colors[i] + '25', borderColor: colors[i],
                    borderWidth: 2, borderRadius: 4,
                }))
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: sc(),
                plugins: { legend: { position: 'top', labels: { font: { size: 11 } } } },
            }
        });
    }

    // ===== Insights =====
    function renderInsights(emps) {
        const insights = HRData.generateInsights(emps);
        document.getElementById('insightsGrid').innerHTML = insights.map(ins => `
            <div class="insight-card">
                <div class="insight-icon ${ins.type}"><i class="${ins.icon}"></i></div>
                <div class="insight-body">
                    <h4>${ins.title}</h4>
                    <p>${ins.text}</p>
                </div>
            </div>
        `).join('');
    }

    // ===== Table =====
    function renderTable(emps) {
        // Apply attrition filter
        const attrFilter = document.getElementById('attritionFilter').value;
        let data = attrFilter === 'all' ? emps : emps.filter(e => e.attrition === attrFilter);

        // Apply search
        const q = document.getElementById('empSearch').value.toLowerCase();
        if (q) data = data.filter(e =>
            e.jobRole.toLowerCase().includes(q) || e.department.toLowerCase().includes(q) ||
            e.gender.toLowerCase().includes(q) || e.marital.toLowerCase().includes(q)
        );

        // Sort
        data.sort((a, b) => {
            let va = a[tableSortCol], vb = b[tableSortCol];
            if (typeof va === 'string') return tableSortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
            return tableSortAsc ? va - vb : vb - va;
        });

        // Render (limit to 100 for performance)
        const display = data.slice(0, 100);
        document.getElementById('empTableBody').innerHTML = display.map(e => {
            const satDots = Array.from({ length: 5 }, (_, i) =>
                `<span class="sat-dot ${i < e.jobSatisfaction ? 'filled' : 'empty'}"></span>`
            ).join('');
            const wlbDots = Array.from({ length: 5 }, (_, i) =>
                `<span class="sat-dot ${i < e.workLifeBalance ? 'filled' : 'empty'}"></span>`
            ).join('');
            return `<tr>
                <td>${e.id}</td>
                <td>${e.department.length > 14 ? e.department.substring(0, 14) + '..' : e.department}</td>
                <td>${e.jobRole}</td>
                <td>${e.age}</td>
                <td>${e.gender}</td>
                <td>$${e.monthlyIncome.toLocaleString()}</td>
                <td>${e.yearsAtCompany} yrs</td>
                <td><div class="sat-dots">${satDots}</div></td>
                <td><div class="sat-dots">${wlbDots}</div></td>
                <td>${e.overTime}</td>
                <td><span class="status-tag ${e.attrition === 'Yes' ? 'left' : 'stayed'}">${e.attrition === 'Yes' ? 'Left' : 'Active'}</span></td>
            </tr>`;
        }).join('');

        document.getElementById('tableFooter').textContent =
            `Showing ${display.length} of ${data.length} employees${data.length > 100 ? ' (limited to 100)' : ''}`;
    }

    // ===== Refresh =====
    function refreshCharts() {
        setDefaults();
        createDeptChart(filtered);
        createAgeChart(filtered);
        createFactorsChart(filtered);
        createSalaryChart(filtered);
        createSatAttritionChart(filtered);
        createTenureChart(filtered);
        createSmallChart('genderChart', 'gender', 'gender', filtered);
        createSmallChart('maritalChart', 'marital', 'marital', filtered);
        createSmallChart('travelChart', 'travel', 'businessTravel', filtered);
        createOvertimeChart(filtered);
        createSatDistChart(filtered);
    }

    function refresh() {
        filtered = HRData.filter(HRData.ALL_EMPLOYEES, getFilters());
        updateKPIs(filtered);
        refreshCharts();
        renderInsights(filtered);
        renderTable(filtered);
    }

    // ===== Events =====
    function bindEvents() {
        document.getElementById('themeToggle').addEventListener('click', toggleTheme);
        document.getElementById('resetFilters').addEventListener('click', resetFilters);

        // All filter dropdowns
        document.querySelectorAll('.filter-item select').forEach(sel => {
            sel.addEventListener('change', refresh);
        });

        // Table sort
        document.querySelectorAll('thead th').forEach(th => {
            const col = th.dataset.col;
            if (col) th.addEventListener('click', () => {
                if (tableSortCol === col) tableSortAsc = !tableSortAsc;
                else { tableSortCol = col; tableSortAsc = true; }
                renderTable(filtered);
            });
        });

        // Table search & attrition filter
        document.getElementById('empSearch').addEventListener('input', () => renderTable(filtered));
        document.getElementById('attritionFilter').addEventListener('change', () => renderTable(filtered));
    }

    // ===== Init =====
    document.addEventListener('DOMContentLoaded', () => {
        loadTheme();
        setDefaults();
        bindEvents();
        refresh();
    });
})();
