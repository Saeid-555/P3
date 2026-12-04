class Student {
    #name;
    #internetApps;
    #advProgramming;
    #publicFinance;
    #quantMethods;
    #attendance;

    constructor(name, internetApps, advProgramming, publicFinance, quantMethods, attendance) {
        this.name = name;
        this.internetApps = internetApps;
        this.advProgramming = advProgramming;
        this.publicFinance = publicFinance;
        this.quantMethods = quantMethods;
        this.attendance = attendance;
    }

    #checkNumber(value, fieldName) {
        if (value === "" || value === null || isNaN(value)) {
            throw new Error(`يجب إدخال قيمة صحيحة في حقل ${fieldName}`);
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error(`قيمة ${fieldName} يجب أن تكون بين 0 و 100`);
        }
        return num;
    }

    get name() {
        return this.#name;
    }
    set name(value) {
        if (value.trim() === "") {
            throw new Error("يجب إدخال اسم الطالب");
        }
        this.#name = value.trim();
    }

    get internetApps() {
        return this.#internetApps;
    }
    set internetApps(value) {
        this.#internetApps = this.#checkNumber(value, "تطبيقات الإنترنت");
    }

    get advProgramming() {
        return this.#advProgramming;
    }
    set advProgramming(value) {
        this.#advProgramming = this.#checkNumber(value, "البرمجة المتقدمة");
    }

    get publicFinance() {
        return this.#publicFinance;
    }
    set publicFinance(value) {
        this.#publicFinance = this.#checkNumber(value, "المالية العامة");
    }

    get quantMethods() {
        return this.#quantMethods;
    }
    set quantMethods(value) {
        this.#quantMethods = this.#checkNumber(value, "الأساليب الكمية لاتخاذ القرار");
    }

    get attendance() {
        return this.#attendance;
    }
    set attendance(value) {
        this.#attendance = this.#checkNumber(value, "نسبة الحضور");
    }

    getAverage() {
        return (this.#internetApps + this.#advProgramming + this.#publicFinance + this.#quantMethods) / 4;
    }

    getGrade() {
        const avg = this.getAverage();
        if (avg >= 90) return "A";
        if (avg >= 80) return "B";
        if (avg >= 70) return "C";
        if (avg >= 60) return "D";
        if (avg >= 50) return "E";
        return "F";
    }
}

const studentsList = [
    new Student("saeid", 95, 92, 90, 93, 98),
    new Student("mohamed", 46, 44, 48, 42, 85),
    new Student("ali", 78, 74, 72, 76, 90),
    new Student("ahmed", 41, 43, 40, 44, 80)
];

const studentNameInput = document.getElementById("studentName");
const internetAppsInput = document.getElementById("internetApps");
const advProgrammingInput = document.getElementById("advProgramming");
const publicFinanceInput = document.getElementById("publicFinance");
const quantMethodsInput = document.getElementById("quantMethods");
const attendanceInput = document.getElementById("attendance");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

function displayStudents() {
    studentsBox.innerHTML = studentsList.map(student => `
        <tr>
            <td class="fw-bold">${student.name}</td>
            <td>${student.internetApps}</td>
            <td>${student.advProgramming}</td>
            <td>${student.publicFinance}</td>
            <td>${student.quantMethods}</td>
            <td>${student.attendance}%</td>
            <td class="fw-bold text-primary">${student.getAverage().toFixed(2)}</td>
            <td><span class="badge bg-secondary">${student.getGrade()}</span></td>
        </tr>
    `).join("");
}

displayStudents();

addBtn.onclick = function () {
    errorBox.classList.add("d-none");
    errorBox.innerHTML = "";

    try {
        const newStudent = new Student(
            studentNameInput.value,
            internetAppsInput.value,
            advProgrammingInput.value,
            publicFinanceInput.value,
            quantMethodsInput.value,
            attendanceInput.value
        );

        studentsList.push(newStudent);
        displayStudents();

        studentNameInput.value = "";
        internetAppsInput.value = "";
        advProgrammingInput.value = "";
        publicFinanceInput.value = "";
        quantMethodsInput.value = "";
        attendanceInput.value = "";

    } catch (error) {
        errorBox.innerHTML = error.message;
        errorBox.classList.remove("d-none");
    }
};

mercyBtn.onclick = function () {
    const strugglingStudents = studentsList.filter(s => s.getAverage() >= 40 && s.getAverage() <= 49);

    const upgradedGrades = strugglingStudents.map(s => s.getAverage() + 5);

    const totalUpgraded = upgradedGrades.reduce((sum, avg) => sum + avg, 0);

    let upgradedAverage = 0;
    if (strugglingStudents.length > 0) {
        upgradedAverage = totalUpgraded / strugglingStudents.length;
    } else {
        reportBox.innerHTML = `<div class="alert alert-info mb-0">لا يوجد طلاب متعثرون (متوسط 40 إلى 49) حالياً.</div>`;
        return;
    }

    const studentNames = strugglingStudents.map(s => s.name).join(" ، ");

    reportBox.innerHTML = `
        <div class="report-summary">
            <h6 class="fw-bold text-primary mb-3">نتيجة لجنة الرأفة (إضافة +5 درجات)</h6>
            <p class="mb-2"><strong>عدد الطلاب المتعثرين:</strong> ${strugglingStudents.length} طلاب</p>
            <p class="mb-2"><strong>أسماء الطلاب:</strong> ${studentNames}</p>
            <p class="mb-0"><strong>المتوسط العام لدرجاتهم بعد التعديل:</strong> ${upgradedAverage.toFixed(2)}</p>
        </div>
    `;
};