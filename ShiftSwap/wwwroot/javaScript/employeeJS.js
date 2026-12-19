async function loadEmployeeTable() {
    const EmpResponse = await fetch('/api/employees');
    const employees = await EmpResponse.json();
    const daysResponse = await fetch('/api/employeeDays');
    const days = await daysResponse.json();
    const arrayDay = ["Пн", "Вт", "Ср", "Чт" , "Пт", "Сб", "Нд"];
    const tbody = document.getElementById('schedule-body-employee');
    tbody.innerHTML = employees.map(e => {
        const empDays = days
            .filter(d => (d.employee_id ?? d.employeeId) === e.id)
            .map(d => {
                const dayNum = Number(d.weekday);
                return arrayDay[dayNum - 1] ?? d.weekday ?? '';
            })
            .join(', ');
        return `
        <tr>
            <td>
                <p class="employee-name">${e.first_name} ${e.last_name}<br>${e.middle_name}</p>
            </td>
            <td><p>${e.email}</p></td>
            <td><p>${e.system_role}</p></td>
            <td><p>${e.position}</p></td>
            <td><span>${empDays}</span></td>
            <td><p>${e.competencies}</p></td>
            <td><button type="button" id = "employee-btn">Редагувати</button></td>
        </tr>
        `;
    }).join('');

}
loadEmployeeTable();