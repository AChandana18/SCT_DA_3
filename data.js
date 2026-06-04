// ===== HR Employee Attrition Dataset =====
// 500 realistic employee records with demographics, job details, satisfaction, and attrition status

const HRData = (() => {
    // Seed-based pseudo-random for reproducibility
    let _seed = 42;
    function rand() { _seed = (_seed * 16807 + 0) % 2147483647; return (_seed - 1) / 2147483646; }
    function randInt(min, max) { return Math.floor(rand() * (max - min + 1)) + min; }
    function pick(arr) { return arr[randInt(0, arr.length - 1)]; }
    function randFloat(min, max) { return +(rand() * (max - min) + min).toFixed(2); }

    const DEPARTMENTS = ['Sales', 'Research & Development', 'Human Resources', 'Marketing', 'IT', 'Finance'];
    const JOB_ROLES = {
        'Sales': ['Sales Executive', 'Sales Representative', 'Sales Manager'],
        'Research & Development': ['Research Scientist', 'Lab Technician', 'R&D Manager', 'Data Scientist'],
        'Human Resources': ['HR Executive', 'HR Manager', 'Recruiter'],
        'Marketing': ['Marketing Executive', 'Content Strategist', 'Brand Manager'],
        'IT': ['Software Engineer', 'System Administrator', 'IT Manager', 'DevOps Engineer'],
        'Finance': ['Accountant', 'Financial Analyst', 'Finance Manager'],
    };
    const EDUCATION_FIELDS = ['Life Sciences', 'Medical', 'Marketing', 'Technical', 'Human Resources', 'Other'];
    const EDUCATION_LEVELS = ['Below College', 'College', 'Bachelor', 'Master', 'Doctorate'];
    const GENDERS = ['Male', 'Female'];
    const MARITAL = ['Single', 'Married', 'Divorced'];
    const TRAVEL = ['Non-Travel', 'Travel_Rarely', 'Travel_Frequently'];
    const OVERTIME = ['Yes', 'No'];
    const PERFORMANCE = ['Low', 'Good', 'Excellent', 'Outstanding'];

    function ageGroup(age) {
        if (age < 25) return '18-24';
        if (age < 35) return '25-34';
        if (age < 45) return '35-44';
        if (age < 55) return '45-54';
        return '55+';
    }

    function salaryBand(salary) {
        if (salary < 3000) return 'Low';
        if (salary < 7000) return 'Medium';
        if (salary < 12000) return 'High';
        return 'Very High';
    }

    function generateEmployees(count) {
        const employees = [];
        for (let i = 0; i < count; i++) {
            const dept = pick(DEPARTMENTS);
            const role = pick(JOB_ROLES[dept]);
            const age = randInt(18, 60);
            const gender = pick(GENDERS);
            const marital = pick(MARITAL);
            const education = pick(EDUCATION_LEVELS);
            const eduField = pick(EDUCATION_FIELDS);
            const travel = pick(TRAVEL);
            const overtime = pick(OVERTIME);
            const yearsAtCompany = randInt(0, Math.min(age - 18, 35));
            const yearsInRole = randInt(0, yearsAtCompany);
            const yearsSincePromo = randInt(0, yearsAtCompany);
            const yearsWithMgr = randInt(0, yearsAtCompany);
            const totalWorkYears = randInt(yearsAtCompany, age - 18);
            const numCompanies = randInt(0, 9);
            const distFromHome = randInt(1, 29);
            const trainLastYear = randInt(0, 6);

            // Satisfaction scores (1-5)
            const jobSatisfaction = randInt(1, 5);
            const envSatisfaction = randInt(1, 5);
            const relationSatisfaction = randInt(1, 5);
            const workLifeBalance = randInt(1, 5);
            const jobInvolvement = randInt(1, 5);

            // Salary based on role seniority and years
            let baseSalary = 2000 + yearsAtCompany * 300 + totalWorkYears * 150;
            if (role.includes('Manager')) baseSalary += 4000;
            if (role.includes('Scientist') || role.includes('Engineer')) baseSalary += 2000;
            if (education === 'Master') baseSalary += 1500;
            if (education === 'Doctorate') baseSalary += 3000;
            const monthlyIncome = Math.round(baseSalary + randInt(-500, 1500));

            const perfRating = pick(PERFORMANCE);

            // Attrition logic - higher chance with realistic factors
            let attritionProb = 0.16; // base ~16%
            if (overtime === 'Yes') attritionProb += 0.12;
            if (jobSatisfaction <= 2) attritionProb += 0.10;
            if (envSatisfaction <= 2) attritionProb += 0.08;
            if (workLifeBalance <= 2) attritionProb += 0.10;
            if (yearsAtCompany <= 2) attritionProb += 0.08;
            if (yearsSincePromo >= 5) attritionProb += 0.07;
            if (travel === 'Travel_Frequently') attritionProb += 0.08;
            if (marital === 'Single') attritionProb += 0.05;
            if (monthlyIncome < 3000) attritionProb += 0.08;
            if (distFromHome > 20) attritionProb += 0.05;
            if (age < 30) attritionProb += 0.04;
            if (numCompanies >= 5) attritionProb += 0.06;
            if (jobSatisfaction >= 4 && workLifeBalance >= 4) attritionProb -= 0.10;
            if (yearsAtCompany >= 10) attritionProb -= 0.08;

            attritionProb = Math.max(0.03, Math.min(0.85, attritionProb));
            const attrition = rand() < attritionProb ? 'Yes' : 'No';

            employees.push({
                id: 1000 + i,
                age, ageGroup: ageGroup(age), gender, marital,
                department: dept, jobRole: role,
                education, educationField: eduField,
                businessTravel: travel, overTime: overtime,
                monthlyIncome, salaryBand: salaryBand(monthlyIncome),
                yearsAtCompany, yearsInRole, yearsSincePromo, yearsWithMgr,
                totalWorkYears, numCompanies, distFromHome, trainLastYear,
                jobSatisfaction, envSatisfaction, relationSatisfaction,
                workLifeBalance, jobInvolvement,
                performanceRating: perfRating,
                attrition,
            });
        }
        return employees;
    }

    const ALL_EMPLOYEES = generateEmployees(500);

    // ===== Analytics Functions =====

    function filter(employees, filters) {
        return employees.filter(e => {
            if (filters.department && filters.department !== 'all' && e.department !== filters.department) return false;
            if (filters.ageGroup && filters.ageGroup !== 'all' && e.ageGroup !== filters.ageGroup) return false;
            if (filters.gender && filters.gender !== 'all' && e.gender !== filters.gender) return false;
            if (filters.marital && filters.marital !== 'all' && e.marital !== filters.marital) return false;
            if (filters.overtime && filters.overtime !== 'all' && e.overTime !== filters.overtime) return false;
            if (filters.travel && filters.travel !== 'all' && e.businessTravel !== filters.travel) return false;
            if (filters.salaryBand && filters.salaryBand !== 'all' && e.salaryBand !== filters.salaryBand) return false;
            return true;
        });
    }

    function kpis(employees) {
        const total = employees.length;
        const left = employees.filter(e => e.attrition === 'Yes').length;
        const stayed = total - left;
        const rate = total > 0 ? (left / total * 100).toFixed(1) : 0;
        const avgSat = total > 0 ? (employees.reduce((s, e) => s + e.jobSatisfaction, 0) / total).toFixed(2) : 0;
        const avgIncome = total > 0 ? Math.round(employees.reduce((s, e) => s + e.monthlyIncome, 0) / total) : 0;
        const avgTenure = total > 0 ? (employees.reduce((s, e) => s + e.yearsAtCompany, 0) / total).toFixed(1) : 0;
        const avgWLB = total > 0 ? (employees.reduce((s, e) => s + e.workLifeBalance, 0) / total).toFixed(2) : 0;
        const overtimePct = total > 0 ? (employees.filter(e => e.overTime === 'Yes').length / total * 100).toFixed(1) : 0;
        return { total, left, stayed, rate, avgSat, avgIncome, avgTenure, avgWLB, overtimePct };
    }

    function attritionByField(employees, field) {
        const groups = {};
        employees.forEach(e => {
            const key = e[field];
            if (!groups[key]) groups[key] = { total: 0, left: 0 };
            groups[key].total++;
            if (e.attrition === 'Yes') groups[key].left++;
        });
        const labels = Object.keys(groups).sort();
        return {
            labels,
            total: labels.map(l => groups[l].total),
            left: labels.map(l => groups[l].left),
            rates: labels.map(l => groups[l].total > 0 ? +(groups[l].left / groups[l].total * 100).toFixed(1) : 0),
        };
    }

    function satisfactionDistribution(employees) {
        const scores = [1, 2, 3, 4, 5];
        const fields = ['jobSatisfaction', 'envSatisfaction', 'workLifeBalance', 'relationSatisfaction'];
        const fieldLabels = ['Job Satisfaction', 'Environment', 'Work-Life Balance', 'Relationships'];
        return fields.map((f, i) => ({
            label: fieldLabels[i],
            data: scores.map(s => employees.filter(e => e[f] === s).length),
        }));
    }

    function attritionBySatisfaction(employees) {
        const scores = [1, 2, 3, 4, 5];
        const fields = ['jobSatisfaction', 'envSatisfaction', 'workLifeBalance', 'relationSatisfaction'];
        const fieldLabels = ['Job Satisfaction', 'Environment', 'Work-Life Balance', 'Relationships'];
        return fields.map((f, i) => ({
            label: fieldLabels[i],
            rates: scores.map(s => {
                const group = employees.filter(e => e[f] === s);
                const left = group.filter(e => e.attrition === 'Yes').length;
                return group.length > 0 ? +(left / group.length * 100).toFixed(1) : 0;
            }),
        }));
    }

    function correlationFactors(employees) {
        // Calculate attrition rate for each factor segment
        const factors = [
            { name: 'Overtime (Yes)', filter: e => e.overTime === 'Yes' },
            { name: 'Low Salary (<$3K)', filter: e => e.monthlyIncome < 3000 },
            { name: 'Frequent Travel', filter: e => e.businessTravel === 'Travel_Frequently' },
            { name: 'Low Job Satisfaction (1-2)', filter: e => e.jobSatisfaction <= 2 },
            { name: 'Low Work-Life Balance (1-2)', filter: e => e.workLifeBalance <= 2 },
            { name: 'Short Tenure (<2 yrs)', filter: e => e.yearsAtCompany < 2 },
            { name: 'No Promotion (5+ yrs)', filter: e => e.yearsSincePromo >= 5 },
            { name: 'Single', filter: e => e.marital === 'Single' },
            { name: 'Long Commute (20+ km)', filter: e => e.distFromHome > 20 },
            { name: 'Young Age (<30)', filter: e => e.age < 30 },
            { name: 'Many Companies (5+)', filter: e => e.numCompanies >= 5 },
            { name: 'Low Env Satisfaction (1-2)', filter: e => e.envSatisfaction <= 2 },
        ];

        const baseRate = employees.length > 0
            ? employees.filter(e => e.attrition === 'Yes').length / employees.length * 100 : 0;

        return factors.map(f => {
            const group = employees.filter(f.filter);
            const left = group.filter(e => e.attrition === 'Yes').length;
            const rate = group.length > 0 ? +(left / group.length * 100).toFixed(1) : 0;
            return { name: f.name, rate, count: group.length, impact: +(rate - baseRate).toFixed(1) };
        }).sort((a, b) => b.rate - a.rate);
    }

    function incomeVsAttrition(employees) {
        const bands = ['Low', 'Medium', 'High', 'Very High'];
        return {
            labels: bands,
            data: bands.map(b => {
                const group = employees.filter(e => e.salaryBand === b);
                const left = group.filter(e => e.attrition === 'Yes').length;
                return group.length > 0 ? +(left / group.length * 100).toFixed(1) : 0;
            }),
            counts: bands.map(b => employees.filter(e => e.salaryBand === b).length),
        };
    }

    function tenureDistribution(employees) {
        const buckets = ['0-2', '3-5', '6-10', '11-15', '16-20', '20+'];
        const ranges = [[0,2],[3,5],[6,10],[11,15],[16,20],[21,100]];
        return {
            labels: buckets,
            stayed: ranges.map(([lo,hi]) => employees.filter(e => e.yearsAtCompany >= lo && e.yearsAtCompany <= hi && e.attrition === 'No').length),
            left: ranges.map(([lo,hi]) => employees.filter(e => e.yearsAtCompany >= lo && e.yearsAtCompany <= hi && e.attrition === 'Yes').length),
        };
    }

    function generateInsights(employees) {
        const k = kpis(employees);
        const corr = correlationFactors(employees);
        const insights = [];

        // Top attrition driver
        if (corr.length > 0) {
            const top = corr[0];
            insights.push({
                type: 'danger', icon: 'fas fa-exclamation-circle',
                title: `#1 Attrition Driver: ${top.name}`,
                text: `Employees in this group have a ${top.rate}% attrition rate, which is ${top.impact > 0 ? '+' : ''}${top.impact}% above the baseline. This is the strongest predictor of employee departure.`
            });
        }

        // Overtime insight
        const otGroup = employees.filter(e => e.overTime === 'Yes');
        const otRate = otGroup.length > 0 ? (otGroup.filter(e => e.attrition === 'Yes').length / otGroup.length * 100).toFixed(1) : 0;
        if (otRate > 25) {
            insights.push({
                type: 'warning', icon: 'fas fa-clock',
                title: 'Overtime Drives Attrition',
                text: `${otRate}% of overtime workers leave vs ${k.rate}% overall. Consider workload redistribution and hiring to reduce overtime dependency.`
            });
        }

        // Salary insight
        const lowPay = employees.filter(e => e.monthlyIncome < 3000);
        const lowPayRate = lowPay.length > 0 ? (lowPay.filter(e => e.attrition === 'Yes').length / lowPay.length * 100).toFixed(1) : 0;
        if (lowPayRate > 20) {
            insights.push({
                type: 'warning', icon: 'fas fa-money-bill-wave',
                title: 'Low Salary = High Flight Risk',
                text: `Employees earning below $3,000/month have ${lowPayRate}% attrition. Targeted raises for high-performers in this bracket could yield significant retention improvements.`
            });
        }

        // Satisfaction insight
        if (parseFloat(k.avgSat) < 3) {
            insights.push({
                type: 'danger', icon: 'fas fa-frown',
                title: 'Low Overall Job Satisfaction',
                text: `Average job satisfaction is ${k.avgSat}/5. Focus on management training, career development, and recognition programs.`
            });
        } else {
            insights.push({
                type: 'success', icon: 'fas fa-smile',
                title: 'Satisfaction Levels Moderate',
                text: `Average satisfaction at ${k.avgSat}/5. Target the lowest-scoring departments with engagement initiatives.`
            });
        }

        // Tenure insight
        const newHires = employees.filter(e => e.yearsAtCompany <= 2);
        const newHireRate = newHires.length > 0 ? (newHires.filter(e => e.attrition === 'Yes').length / newHires.length * 100).toFixed(1) : 0;
        insights.push({
            type: 'info', icon: 'fas fa-user-clock',
            title: 'Early Tenure is Critical',
            text: `${newHireRate}% of employees with 0-2 years leave. Strengthen onboarding, assign mentors, and schedule 90-day check-ins to improve early retention.`
        });

        // Promotion insight
        const noPromo = employees.filter(e => e.yearsSincePromo >= 5);
        const noPromoRate = noPromo.length > 0 ? (noPromo.filter(e => e.attrition === 'Yes').length / noPromo.length * 100).toFixed(1) : 0;
        if (noPromoRate > 20) {
            insights.push({
                type: 'warning', icon: 'fas fa-level-up-alt',
                title: 'Stagnation Increases Attrition',
                text: `Employees without a promotion for 5+ years show ${noPromoRate}% attrition. Implement clear career ladders and annual promotion reviews.`
            });
        }

        return insights;
    }

    return {
        ALL_EMPLOYEES, DEPARTMENTS, GENDERS, MARITAL, TRAVEL, OVERTIME,
        EDUCATION_LEVELS, PERFORMANCE,
        filter, kpis, attritionByField, satisfactionDistribution,
        attritionBySatisfaction, correlationFactors, incomeVsAttrition,
        tenureDistribution, generateInsights,
    };
})();
