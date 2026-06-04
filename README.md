# Interactive Visualization - HR Employee Attrition Report

An interactive, filterable dashboard that analyzes HR Employee Attrition data to answer: **"Why are employees leaving?"** Built as a web-based alternative to Power BI/Tableau, with 7 cross-filters, 11 dynamic charts, a correlation analysis engine, and auto-generated actionable insights.

---

## Key Question Answered

> **"Why are employees leaving?"**

The dashboard reveals that the top attrition drivers are:
1. **Overtime** - Employees working overtime have significantly higher attrition rates
2. **Low Salary** - Those earning below $3,000/month are at highest flight risk
3. **Low Job Satisfaction** - Scores of 1-2 out of 5 correlate with high departure
4. **Poor Work-Life Balance** - Strong predictor of employee turnover
5. **Short Tenure** - Employees with 0-2 years are most likely to leave
6. **No Promotions** - Stagnation (5+ years without promotion) drives attrition
7. **Frequent Travel** - Business travel frequency correlates with higher turnover

---

## Features

### 7 Cross-Filters (Power BI / Tableau style)
| Filter | Options |
|--------|---------|
| Department | All / Sales / R&D / HR / Marketing / IT / Finance |
| Age Group | All / 18-24 / 25-34 / 35-44 / 45-54 / 55+ |
| Gender | All / Male / Female |
| Marital Status | All / Single / Married / Divorced |
| Overtime | All / Yes / No |
| Business Travel | All / Non-Travel / Rarely / Frequently |
| Salary Band | All / Low / Medium / High / Very High |

All 11 charts, 8 KPIs, insights, and table update instantly when any filter changes.

### 8 KPI Cards
Total Employees, Employees Left, Attrition Rate, Avg. Satisfaction, Avg. Income, Avg. Tenure, Work-Life Balance, Overtime %

### 11 Interactive Charts
| Chart | Type | Shows |
|-------|------|-------|
| Attrition by Department | Stacked Bar | Stayed vs Left per department |
| Attrition by Age Group | Bar (color-coded) | Attrition rate by age bracket |
| Top Attrition Factors | Horizontal Bar | Top 10 correlated risk factors ranked |
| Attrition by Salary Band | Doughnut | Attrition rate across income levels |
| Satisfaction vs Attrition | Multi-line | How each satisfaction dimension affects attrition |
| Tenure Distribution | Stacked Bar | Stayed vs Left by tenure bucket |
| By Gender | Bar | Attrition rate comparison |
| By Marital Status | Bar | Single vs Married vs Divorced |
| By Business Travel | Bar | Non-Travel vs Rarely vs Frequently |
| Overtime vs Attrition | Grouped Bar | Stayed vs Left for OT/non-OT |
| Satisfaction Distribution | Grouped Bar | Score distribution across 4 dimensions |

### Correlation Analysis Engine
Automatically calculates attrition rates for 12 risk segments and ranks them by impact above baseline. This answers **"Which factors correlate most with attrition?"**

### Auto-Generated Insights
Dynamic insight cards that update based on the filtered data:
- Top attrition driver identification
- Overtime impact analysis
- Salary-based flight risk
- Satisfaction level assessment
- Early tenure retention recommendations
- Promotion stagnation alerts

### Employee Detail Table
- 500 employee records with sortable columns
- Filter by Stayed/Left status
- Search by role, department, gender
- Satisfaction and WLB shown as dot ratings
- Limited to 100 rows for performance

---

## Dataset

**500 simulated employees** with realistic attrition patterns. The attrition probability model accounts for:
- Overtime (+12% probability)
- Low satisfaction (+10%)
- Poor work-life balance (+10%)
- Low salary (+8%)
- Short tenure (+8%)
- Frequent travel (+8%)
- No recent promotion (+7%)
- Many previous companies (+6%)
- Long commute (+5%)
- Single marital status (+5%)
- Young age (+4%)

Each employee has 25+ attributes including demographics, job details, satisfaction scores, and attrition status.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure |
| CSS3 | Styling, dark mode, responsive design |
| JavaScript (ES6+) | Data engine, filtering, chart rendering, insights |
| [Chart.js 4.x](https://www.chartjs.org/) | All chart visualizations |
| [Font Awesome 6](https://fontawesome.com/) | Icons |

---

## Project Structure

```
Interactive Visualization/
├── index.html      # Dashboard layout with filters, charts, table
├── styles.css      # Full styling (responsive + dark mode)
├── data.js         # 500 employee records + analytics engine
├── app.js          # Charts, filtering, table, insights rendering
└── README.md       # Documentation
```

---

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- No build tools, server, or installation required

### How to Run
1. Open `index.html` in your browser
2. Use the 7 filter dropdowns to slice data by Department, Age, Gender, etc.
3. All charts, KPIs, and insights update instantly

---

## Usage Guide

1. **Apply Filters** - Use any combination of the 7 dropdown filters. All visualizations respond instantly.
2. **Reset Filters** - Click the "Reset" button to clear all filters.
3. **Identify Risk Factors** - Check the "Top Factors Correlated with Attrition" horizontal bar chart.
4. **Compare Satisfaction** - The multi-line chart shows how each satisfaction dimension (Job, Environment, WLB, Relationships) affects attrition across scores 1-5.
5. **Analyze Demographics** - Use Gender, Marital Status, and Travel charts to find demographic patterns.
6. **Read Insights** - Auto-generated insight cards provide specific, actionable recommendations.
7. **Explore Employee Data** - Sort, search, and filter the employee table. Toggle between "Left Only" or "Stayed Only" views.
8. **Toggle Dark Mode** - Click the moon/sun icon.

---

## Comparison with Power BI / Tableau

| Feature | This Project | Power BI / Tableau |
|---------|-------------|-------------------|
| Cross-filtering | 7 filters, all charts respond | Native slicer support |
| Chart types | 11 interactive charts | Drag-and-drop builder |
| Correlation analysis | Custom JS engine | Requires DAX/calculated fields |
| Auto-insights | Built-in insight generator | Power BI Smart Narratives |
| Hosting | Static HTML (no server) | Cloud service required |
| Cost | Free | Licensed software |
| Customization | Full code control | Limited to built-in options |

---

## License

This project is created for educational purposes as part of a college assignment.
