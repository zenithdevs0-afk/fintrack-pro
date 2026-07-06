
// 1. تسجيل الدخول
function login() {
    const user = document.getElementById('username').value;
    if (user) {
        currentUser = user;
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('dashboardPage').style.display = 'block';
        updateUI(); // تحميل بيانات المستخدم فوراً
    } else {
        alert("Please enter a username!");
    }
}

// 2. إضافة عملية (دخل أو مصروف)
function addTransaction() {
    const desc = document.getElementById('desc').value;
    const amount = parseFloat(document.getElementById('amount').value);
   
    if (desc && !isNaN(amount)) {
        // جلب البيانات القديمة للمستخدم أو إنشاء مصفوفة فارغة
        let data = JSON.parse(localStorage.getItem(currentUser) || "[]");
       
        // إضافة العملية الجديدة
        data.push({ desc, amount });
       
        // حفظ البيانات في المتصفح
        localStorage.setItem(currentUser, JSON.stringify(data));
       
        // تفريغ الخانات
        document.getElementById('desc').value = '';
        document.getElementById('amount').value = '';
       
        // تحديث الواجهة
        updateUI();
    } else {
        alert("Please enter a valid description and amount.");
    }
}

// 3. تحديث الواجهة (الجدول + المجموع + الرسم البياني)


    // إضافة سطر المجموع النهائي
    list.innerHTML += `<tr style="background:#d4af37; color:#0f172a; font-weight:bold;">
                        <td>TOTAL NET</td><td>${totalNet}</td>
                      </tr>`;

    // تحديث الرسم البياني
    initChart(data);

function setSalary() {
    const salary = document.getElementById('salaryInput').value;
    localStorage.setItem(currentUser + "_salary", salary); // حفظ الراتب باسم المستخدم
    updateUI();
}




function updateUI() {
    const data = JSON.parse(localStorage.getItem(currentUser) || "[]");
    const salary = parseFloat(localStorage.getItem(currentUser + "_salary") || "0");
    const list = document.getElementById('transactionList');
    list.innerHTML = "";
   
    let expenses = 0;
   
    data.forEach((item, index) => {
        expenses += Math.abs(item.amount);
        // أضفنا زر الحذف هنا
        list.innerHTML += `<tr>
            <td>${item.desc}</td>
            <td>${item.amount}</td>
            <td><button onclick="deleteTransaction(${index})" style="background:#ef4444; color:white; border:none; padding:5px 10px; cursor:pointer;">Delete</button></td>
        </tr>`;
    });

    let remaining = salary - expenses;
    list.innerHTML += `
        <tr style="background:#d4af37; color:#0f172a; font-weight:bold;"><td>TOTAL SALARY</td><td>${salary}</td><td>-</td></tr>
        <tr style="background:#ffffff; color:#0f172a; font-weight:bold;"><td>TOTAL EXPENSES</td><td>${expenses}</td><td>-</td></tr>
        <tr style="background:#10b981; color:#fff; font-weight:bold;"><td>REMAINING BALANCE</td><td>${remaining}</td><td>-</td></tr>
    `;
   
    initChart(data);
}


function initChart(data) {
    const ctx = document.getElementById('myChart').getContext('2d');
    const salary = parseFloat(localStorage.getItem(currentUser + "_salary") || "0");
    let expenses = 0;
    data.forEach(item => expenses += Math.abs(item.amount));

    // حساب النسبة المئوية
    const percentage = salary > 0 ? (expenses / salary) * 100 : 0;

    // تحديد اللون بناءً على النسب

let chartColor;
    if (percentage > 100) chartColor = '#000000'; // أسود (Over budget)
    else if (percentage > 75) chartColor = '#ef4444'; // أحمر (قريب من النهاية)
    else if (percentage > 50) chartColor = '#f97316'; // برتقالي (تجاوزت النصف)
    else chartColor = '#22c55e'; // أخضر (آمنة)

    if (window.myChartInstance) window.myChartInstance.destroy();
   
    window.myChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Expenses', 'Remaining'],
            datasets: [{
                data: [expenses, Math.max(0, salary - expenses)],
                backgroundColor: [chartColor, '#e2e8f0'] // اللون المختار + رمادي للباقي
            }]
        }
    });
}
function deleteTransaction(index) {
    let data = JSON.parse(localStorage.getItem(currentUser) || "[]");
    // حذف العنصر الذي اخترناه
    data.splice(index, 1);
    localStorage.setItem(currentUser, JSON.stringify(data));
    // تحديث الجدول فوراً
    updateUI();
}

