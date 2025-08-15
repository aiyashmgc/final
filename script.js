
const sampleDashboardData = [
    { name: "Area 1 Task 1", start: 1, end: 5, color: "#4caf50" },
    { name: "Area 1 Task 2", start: 3, end: 7, color: "#f44336" },
];
const samplePlannerData = [
    { name: "Area 2 Task 1", start: 2, end: 6, color: "#2196f3" },
    { name: "Area 2 Task 2", start: 5, end: 10, color: "#ff9800" },
    { name: "Area 2 Task 3", start: 8, end: 12, color: "#9c27b0" },
];

function renderGantt(containerId, tasks) {
    const container = document.getElementById(containerId);
    const days = 30;
    const months = ["Jan", "Feb", "Mar"];
    const monthDays = [10, 10, 10]; // for demonstration only
    
    let table = "<table class='gantt-table'>";
    
    // Month row
    table += "<tr>";
    months.forEach((m, i) => {
        table += `<th class='gantt-month' colspan='${monthDays[i]}'>${m}</th>`;
    });
    table += "</tr>";
    
    // Day row
    table += "<tr>";
    for (let d = 1; d <= days; d++) {
        table += `<th class='gantt-day'>${d}</th>`;
    }
    table += "</tr>";
    
    // Task rows (stacking overlapping)
    tasks.forEach(task => {
        let row = "<tr>";
        for (let d = 1; d <= days; d++) {
            if (d >= task.start && d <= task.end) {
                row += `<td><div class='task-bar' style='background:${task.color}'></div></td>`;
            } else {
                row += "<td></td>";
            }
        }
        row += "</tr>";
        table += row;
    });
    
    table += "</table>";
    container.innerHTML = table;
}
