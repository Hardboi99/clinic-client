const translations = {
    en: {
        "app-name": "MedCalc Pro",
        "hero-title": "Medical Schedule Generator",
        "hero-subtitle": "Generate professional medicine schedules in seconds.",
        "patient-info": "Patient Information",
        "patient-name": "Patient Name",
        "clinic-name": "Clinic/Doctor Name",
        "schedule-config": "Schedule Configuration",
        "start-date": "Start Date",
        "select-days": "Select Treatment Days",
        "include-mor-eve": "Include Mor-Eve (14 days cycle)",
        "medicine-details": "Medicine Details",
        "cold-fever": "Cold/Fever",
        "gases": "Gases",
        "acidity": "Acidity",
        "cough": "Cough",
        "custom-type": "Custom Type",
        "calculate": "Generate Schedule",
        "reset": "Reset",
        "calculated-schedule": "Calculated Schedule",
        "print-report": "Print Report",
        "date": "Date",
        "all-rights": "All rights reserved.",
        "error-start-date": "Please select a start date.",
        "error-select-day": "Please select at least one day.",
        "doses": "doses",
        "pills": "pills"
    },
    hi: {
        "app-name": "मेडकैल्क प्रो",
        "hero-title": "चिकित्सा समय सारिणी जनरेटर",
        "hero-subtitle": "सेकंडों में पेशेवर दवा समय सारिणी बनाएं।",
        "patient-info": "रोगी की जानकारी",
        "patient-name": "रोगी का नाम",
        "clinic-name": "क्लिनिक/डॉक्टर का नाम",
        "schedule-config": "शेड्यूल कॉन्फ़िगरेशन",
        "start-date": "आरंभ तिथि",
        "select-days": "उपचार के दिन चुनें",
        "include-mor-eve": "Mor-Eve शामिल करें (14 दिनों का चक्र)",
        "medicine-details": "दवा का विवरण",
        "cold-fever": "सर्दी/बुखार",
        "gases": "गैस",
        "acidity": "एसिडिटी",
        "cough": "खांसी",
        "custom-type": "कस्टम प्रकार",
        "calculate": "शेड्यूल बनाएं",
        "reset": "रीसेट करें",
        "calculated-schedule": "गणना किया गया शेड्यूल",
        "print-report": "रिपोर्ट प्रिंट करें",
        "date": "तारीख",
        "footer-note": "जल्द ठीक हो जाएं! यह एक जनरेट किया गया दवा शेड्यूल है।",
        "all-rights": "सर्वाधिकार सुरक्षित।",
        "error-start-date": "कृपया आरंभ तिथि चुनें।",
        "error-select-day": "कृपया कम से कम एक दिन चुनें।",
        "doses": "खुराक",
        "pills": "गोलियां"
    },
    mr: {
        "app-name": "मेडकॅल्क प्रो",
        "hero-title": "वैद्यकीय वेळापत्रक जनरेटर",
        "hero-subtitle": "काही सेकंदात व्यावसायिक औषध वेळापत्रक तयार करा.",
        "patient-info": "रुग्णाची माहिती",
        "patient-name": "रुग्णाचे नाव",
        "clinic-name": "क्लिनिक/डॉक्टरांचे नाव",
        "schedule-config": "वेळापत्रक कॉन्फिगरेशन",
        "start-date": "प्रारंभ तारीख",
        "select-days": "उपचाराचे दिवस निवडा",
        "include-mor-eve": "Mor-Eve समाविष्ट करा (14 दिवसांचे चक्र)",
        "medicine-details": "औषधांचा तपशील",
        "cold-fever": "सर्दी/ताप",
        "gases": "गॅस",
        "acidity": "अॅसिडिटी",
        "cough": "खोकला",
        "custom-type": "सानुकूल प्रकार",
        "calculate": "वेळापत्रक तयार करा",
        "reset": "रीसेट करा",
        "calculated-schedule": "गणन केलेले वेळापत्रक",
        "print-report": "रिपोर्ट प्रिंट करा",
        "date": "तारीख",
        "footer-note": "लवकर बरे व्हा! हे एक तयार केलेले औषध वेळापत्रक आहे.",
        "all-rights": "सर्व हक्क राखीव.",
        "error-start-date": "कृपया प्रारंभ तारीख निवडा.",
        "error-select-day": "कृपया किमान एक दिवस निवडा.",
        "doses": "डोस",
        "pills": "गोळ्या"
    }
};

let currentLang = 'en';

function updateLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            if (el.tagName === 'INPUT' && el.placeholder) {
                el.placeholder = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });
}

function generateCheckboxes() {
    const checkboxGroup = document.getElementById('checkbox-group');
    if (!checkboxGroup) return;
    
    checkboxGroup.innerHTML = '';
    for (let i = 0; i <= 30; i++) {
        const label = document.createElement('label');
        label.className = 'checkbox-item';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = i;
        checkbox.className = 'day-checkbox';
        
        const span = document.createElement('span');
        span.textContent = i;
        
        label.appendChild(checkbox);
        label.appendChild(span);
        checkboxGroup.appendChild(label);
    }
}

function calculateDates() {
    try {
        const startDateInput = document.getElementById('start-date').value;
        const patientName = document.getElementById('patient-name').value;
        const clinicName = document.getElementById('clinic-name').value;
        const errorMessage = document.getElementById('error-message');
        const resultArea = document.getElementById('result-area');
        const resultTableBody = document.getElementById('result-table').querySelector('tbody');
        const morEveSelected = document.getElementById('mor-eve-checkbox').checked;

        if (!startDateInput) {
            errorMessage.textContent = translations[currentLang]["error-start-date"];
            errorMessage.classList.add('show');
            return;
        }

        const checkboxes = document.querySelectorAll('.day-checkbox:checked');
        const selectedDays = Array.from(checkboxes).map(checkbox => parseInt(checkbox.value));

        if (selectedDays.length === 0) {
            errorMessage.textContent = translations[currentLang]["error-select-day"];
            errorMessage.classList.add('show');
            return;
        }

        resultTableBody.innerHTML = '';
        errorMessage.textContent = '';
        errorMessage.classList.remove('show');

        document.getElementById('display-patient-name').textContent = patientName || 'N/A';
        document.getElementById('display-clinic-name').textContent = clinicName || 'MedCalc Pro Clinic';
        document.getElementById('display-date').textContent = new Date().toLocaleDateString();

        const startDate = new Date(startDateInput);
        const dates = selectedDays.map(day => {
            const nextDate = new Date(startDate);
            nextDate.setDate(startDate.getDate() + day);
            return {
                date: nextDate,
                formatted: nextDate.toLocaleDateString(currentLang === 'en' ? 'en-GB' : (currentLang === 'hi' ? 'hi-IN' : 'mr-IN')),
                type: 'regular'
            };
        });

        if (morEveSelected) {
            const latestDate = new Date(Math.max(...dates.map(d => d.date.getTime())));
            const daysDifference = Math.ceil((latestDate - startDate) / (1000 * 60 * 60 * 24));
            const morEveCount = Math.floor(daysDifference / 14) + 1;
            
            for (let i = 0; i < morEveCount; i++) {
                dates.push({
                    formatted: morEveCount === 1 ? 'Mor-Eve' : `Mor-Eve ${i + 1}`,
                    type: 'mor-eve'
                });
            }
        }

        const pillOptions = [
            { id: 'cold-fever', label: translations[currentLang]['cold-fever'] },
            { id: 'gases', label: translations[currentLang]['gases'] },
            { id: 'acidity', label: translations[currentLang]['acidity'] },
            { id: 'cough', label: translations[currentLang]['cough'] },
            { id: 'userText', label: document.getElementById('userTextValue').value }
        ];

        pillOptions.forEach(option => {
            const select = document.getElementById(option.id);
            const val = parseInt(select.value);
            if (val > 0) {
                for (let i = 0; i < val; i++) {
                    dates.push({
                        formatted: `${option.label} ${i + 1}`,
                        type: 'pill',
                        info: `6-6-6-6 ${translations[currentLang]['pills']}`
                    });
                }
            }
        });

        for (let i = 0; i < dates.length; i += 4) {
            const row = document.createElement('tr');
            for (let j = 0; j < 4; j++) {
                const cell = document.createElement('td');
                cell.contentEditable = "true";
                if (i + j < dates.length) {
                    const entry = dates[i + j];
                    let content = '';
                    if (entry.type === 'regular') {
                        content = `<div class="date">${entry.formatted}</div><div class="info">9am (3 ${translations[currentLang]['doses']})</div>`;
                    } else if (entry.type === 'mor-eve') {
                        content = `<div class="date">${entry.formatted}</div><div class="info">4-0-4 ${translations[currentLang]['pills']}</div>`;
                    } else {
                        content = `<div class="date">${entry.formatted}</div><div class="info">${entry.info}</div>`;
                    }
                    cell.innerHTML = content;
                    cell.style.animation = `fadeIn 0.3s ease-out ${j * 0.1}s forwards`;
                    cell.style.opacity = '0';
                }
                row.appendChild(cell);
            }
            resultTableBody.appendChild(row);
        }

        resultArea.classList.add('show');
        resultArea.scrollIntoView({ behavior: 'smooth' });

    } catch (e) {
        console.error(e);
    }
}

function resetForm() {
    document.getElementById('patient-name').value = '';
    document.getElementById('clinic-name').value = '';
    document.getElementById('start-date').value = '';
    document.getElementById('mor-eve-checkbox').checked = false;
    document.querySelectorAll('.day-checkbox').forEach(cb => cb.checked = false);
    ['cold-fever', 'gases', 'acidity', 'cough', 'userText'].forEach(id => {
        document.getElementById(id).value = '0';
    });
    document.getElementById('result-area').classList.remove('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function printTable() {
    window.print();
}

function init() {
    generateCheckboxes();
    
    const languageSelect = document.getElementById('language-select');
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            updateLanguage(e.target.value);
        });
    }

    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const body = document.body;
            const icon = document.querySelector('#theme-btn i');
            if (body.classList.contains('dark-mode')) {
                body.classList.remove('dark-mode');
                body.classList.add('light-mode');
                icon.className = 'fas fa-moon';
            } else {
                body.classList.remove('light-mode');
                body.classList.add('dark-mode');
                icon.className = 'fas fa-sun';
            }
        });
    }

    const userTextLabel = document.getElementById('userTextLabel');
    const userTextValue = document.getElementById('userTextValue');
    if (userTextLabel && userTextValue) {
        userTextLabel.addEventListener('input', () => {
            userTextValue.value = userTextLabel.textContent;
        });
    }

    const calcBtn = document.getElementById('calc-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', calculateDates);
    }

    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetForm);
    }

    const printBtn = document.getElementById('print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', printTable);
    }

    const startDateInput = document.getElementById('start-date');
    if (startDateInput) {
        startDateInput.valueAsDate = new Date();
    }
}

if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}
