const openBtn = document.getElementById('add-shift');
const modalContainer = document.querySelector('.modal-container-add');
const closeBtn = document.getElementById('close-shif-panel');

openBtn.addEventListener('click', () => {
    modalContainer.classList.add('show')
});
closeBtn.addEventListener('click', () => {
    modalContainer.classList.remove('show')
});

const dates = ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10',
    '2026-12-11', '2026-12-12', '2026-12-13'];

function calculateHours(start, end){
    return parseInt(end) - parseInt(start);
}

function shiftCard(s) {
    const time = `${s.start_time} - ${s.end_time}`;
    const hours = calculateHours(s.start_time, s.end_time);

    if (s.status == 'pending') {
        return `<div class="expect-card">
            <span></span>
            <div class="expect-card-text">
                <p>${time}</p>
                <div class="expect-info">
                    <p>${hours} год. роботи</p>
                    <p class="expect-confirm">В обробці</p>
                </div>
            </div>
        </div>`;
    }

    let cls;

    if (parseInt(s.start_time)>= 14) {
        cls = 'night-card';
    }
    else {
        cls = 'day-card';
    }
    return `<div class="${cls}">
        <span></span>
        <div class="${cls}-text">
            <p>${time}</p>
            <p>${hours} год. роботи</p>
        </div>
    </div>`;
}

async function loadShiftSchedule() {
    const EmpResponse = await fetch('/api/employees');
    const ShiftResponse = await fetch('/api/shifts');
    const daysResponse = await fetch('/api/employeeDays');
    const days = await daysResponse.json();
    const employees = await EmpResponse.json();
    const shifts = await ShiftResponse.json();


    const tbody = document.getElementById('schedule-body');
    tbody.innerHTML = employees.map(e => {
        const mine = shifts.filter(s => s.employee_id == e.id);
        const myDays = days.filter(d => d.employee_id == e.id).map(d => d.weekday);;
        const total = mine.reduce((sum, s) => sum + calculateHours(s.start_time, s.end_time), 0);
        const isOvertime = total > e.week_hour;

        const cells = dates.map((date, i) => {
            const s = mine.find(x => (x.shift_date ?? x.shift_data) == date);
            if (s) return `<td>${shiftCard(s)}</td>`;
            if (!myDays.includes(i + 1)) {
                return `<td><div class="inaccessible-card"><p>Недоступний</p></div></td>`;
            }
            return '<td></td>';
        }).join('');
    return `<tr>
            <td>
                <p class="employee-name">${e.first_name} ${e.last_name}</p>
                <div class="info">
                    <p>${e.position}</p>
                    <span class="${isOvertime ? 'hours-over' : ''}">${total}год./${e.week_hour}год.</span>
                </div>
            </td>
            ${cells}
        </tr>`;
    }).join('');

}

loadShiftSchedule();

let selectedEmployeeId = null;
let selectedShift = null;

function bindDropdown(group, onSelect) {
    if (!group) return;

    const btn = group.querySelector('.dropdown-text');
    const btnText = group.querySelector('.dropdown-text span');
    const options = group.querySelectorAll('.dorpdown-list-item');

    if (!btn || !btnText) return;

    btn.addEventListener('click', () => {
        group.classList.toggle('active');
    });

    options.forEach(option => {
        option.addEventListener('click', () => {
            btnText.innerText = option.innerText.trim();
            group.classList.remove('active');
            if (onSelect) onSelect(option);
        });
    });
}

async function loadPopUpPanel() {
    const response = await fetch('/api/employees');
    const employees = await response.json();

    const div = document.getElementById('dropdown-employee');
    div.innerHTML = employees.map(e => `
        <div class="dorpdown-list-item" data-id="${e.id}">${e.first_name} ${e.last_name}</div>
    `).join('');

    const employeeGroup = div.closest('.field-group');
    bindDropdown(employeeGroup, (item) => {
        selectedEmployeeId = item.dataset.id;
    });
}

const shiftGroup = document.querySelectorAll('.data-shift .field-group')[1];
bindDropdown(shiftGroup, (item) => {
    selectedShift = item.innerText.trim();
});

loadPopUpPanel();

document.querySelector('.add-bth-shift').addEventListener('click', async () => {
    const date = document.getElementById('shift-date').value;
    if (!selectedEmployeeId || !selectedShift || !date) return;

    const morning = selectedShift.startsWith('Ранкова');

    const jsDay = new Date(date + 'T00:00:00').getDay();
    const weekday = jsDay === 0 ? 7 : jsDay;

    const daysResponse = await fetch('/api/employeeDays');
    const days = await daysResponse.json();
    const available = days.some(d => d.employee_id == selectedEmployeeId && d.weekday == weekday);

    if (!available) {
        alert('Працівник недоступний у цей день');
        return;
    }
    const response = await fetch('/api/shifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            employee_id: Number(selectedEmployeeId),
            shift_data: date,
            start_time: morning ? '07:00' : '14:00',
            end_time: morning ? '15:00' : '22:00',
            status: 'confirmed',
            is_replacement: 0
        })
    });
    if (!response.ok) {
        alert(response.status + ' ' + await response.text());
        return;
    }
    modalContainer.classList.remove('show');
    loadShiftSchedule();
});


async function loadEmployeeTable() {
    const EmpResponse = await fetch('/api/employees');
    const employee = await EmpResponse.json();


    const tbody = document.getElementById('schedule-body-employee');
    tbody.innerHTML = employees.map(e => {
        `<tr>
            <td>
                <p class="employee-name">${e.first_name} ${e.last_name} ${e.middle_name}</p>
            </td>
            ${cells}
        </tr>`;
    }).join('');

}
loadEmployeeTable();