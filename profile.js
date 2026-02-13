
const ACADEMIC_DATA = {
    '5-1': [
        { name: 'Математичний аналіз', grade: 98, tooltip: 'Математичний аналіз (Магістр 1). Оцінка: 98/100. Статус: Зараховано' },
        { name: 'Алгоритми та структури даних', grade: 92, tooltip: 'Оцінка: 92/100 (Відмінно). Зараховано' },
        { name: "Об'єктно-орієнтоване програмування", grade: 85, tooltip: 'Оцінка: 85/100 (Дуже добре). В процесі' },
        { name: 'Комп\'ютерні мережі', grade: 78, tooltip: 'Оцінка: 78/100 (Добре). Потрібно доопрацювання' },
        { name: 'Іноземна мова (проф.)', grade: 88, tooltip: 'Оцінка: 88/100. Зараховано' },
    ],
    '5-2': [
        { name: 'Машинне навчання', grade: 95, tooltip: 'Машинне навчання. Оцінка: 95/100' },
        { name: 'Веб-технології', grade: 88, tooltip: 'Веб-технології. Оцінка: 88/100' },
        { name: 'Бази даних', grade: 91, tooltip: 'Бази даних. Оцінка: 91/100' },
        { name: 'Теорія ймовірностей', grade: 82, tooltip: 'Теорія ймовірностей. Оцінка: 82/100' },
    ],
    '1-1': [
        { name: 'Вступ до програмування', grade: 90, tooltip: 'Вступ до програмування. Оцінка: 90/100' },
        { name: 'Дискретна математика', grade: 85, tooltip: 'Дискретна математика. Оцінка: 85/100' },
        { name: 'Лінійна алгебра', grade: 88, tooltip: 'Лінійна алгебра. Оцінка: 88/100' },
    ],
    '1-2': [
        { name: 'Програмування на C++', grade: 87, tooltip: 'Програмування на C++. Оцінка: 87/100' },
        { name: 'Архітектура комп\'ютера', grade: 79, tooltip: 'Архітектура комп\'ютера. Оцінка: 79/100' },
        { name: 'Іноземна мова', grade: 92, tooltip: 'Іноземна мова. Оцінка: 92/100' },
        { name: 'Фізика', grade: 81, tooltip: 'Фізика. Оцінка: 81/100' },
    ],
    '2-1': [
        { name: 'Структури даних', grade: 94, tooltip: 'Структури даних. Оцінка: 94/100' },
        { name: 'Операційні системи', grade: 86, tooltip: 'Операційні системи. Оцінка: 86/100' },
        { name: 'Теорія алгоритмів', grade: 89, tooltip: 'Теорія алгоритмів. Оцінка: 89/100' },
    ],
    '2-2': [
        { name: 'Бази даних (вступ)', grade: 91, tooltip: 'Бази даних. Оцінка: 91/100' },
        { name: 'Комп\'ютерні мережі (вступ)', grade: 84, tooltip: 'Комп\'ютерні мережі. Оцінка: 84/100' },
        { name: 'Чисельні методи', grade: 77, tooltip: 'Чисельні методи. Оцінка: 77/100' },
    ],
    '6-1': [
        { name: 'Дослідницький семінар', grade: 96, tooltip: 'Дослідницький семінар. Оцінка: 96/100' },
        { name: 'Сучасні технології розробки ПЗ', grade: 90, tooltip: 'Сучасні технології. Оцінка: 90/100' },
        { name: 'Практика', grade: 100, tooltip: 'Практика. Оцінка: 100/100' },
    ],
};

function getGradeClass(grade) {
    if (grade >= 90) return 'high';
    if (grade >= 75) return 'medium';
    return 'low';
}

function renderAcademicBlock() {
    const courseSelect = document.getElementById('academic-course');
    const semesterSelect = document.getElementById('academic-semester');
    const gridEl = document.getElementById('academic-subjects-grid');
    const summaryEl = document.getElementById('academic-summary');
    if (!courseSelect || !semesterSelect || !gridEl) return;

    const course = courseSelect.value;
    const semester = semesterSelect.value;
    const key = `${course}-${semester}`;
    const courseLabels = { '1': '1 (Бакалавр)', '2': '2 (Бакалавр)', '3': '3 (Бакалавр)', '4': '4 (Бакалавр)', '5': '1 (Магістр)', '6': '2 (Магістр)' };
    const subjects = ACADEMIC_DATA[key] || [];

    if (summaryEl) {
        summaryEl.textContent = `Курс: ${courseLabels[course] || course}, Семестр: ${semester}`;
    }

    gridEl.innerHTML = '';
    const expandBtn = document.getElementById('academic-expand-btn');
    const expandCountEl = document.getElementById('academic-expand-count');

    if (subjects.length === 0) {
        gridEl.classList.add('academic-empty');
        gridEl.classList.remove('academic-collapsed');
        gridEl.innerHTML = '<p class="academic-empty-msg">Немає даних для обраного курсу та семестру.</p>';
        if (expandBtn) expandBtn.hidden = true;
        return;
    }
    gridEl.classList.remove('academic-empty');
    const COLLAPSE_THRESHOLD = 4;
    const hasMoreThanFour = subjects.length > COLLAPSE_THRESHOLD;

    subjects.forEach((s, index) => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.setAttribute('data-tooltip', s.tooltip || '');
        card.innerHTML = `
            <div class="subject-info">
                <span class="subject-name">${s.name}</span>
                <span class="subject-grade ${getGradeClass(s.grade)}" data-tooltip="${(s.tooltip || '').replace(/"/g, '&quot;')}">${s.grade}/100</span>
            </div>
            <div class="progress-container">
                <div class="progress-bar progress-bar-animate ${getGradeClass(s.grade)}" style="--p: ${s.grade}" role="progressbar" aria-valuenow="${s.grade}" aria-valuemin="0" aria-valuemax="100"></div>
            </div>
        `;
        gridEl.appendChild(card);
    });

    if (hasMoreThanFour) {

    } else {
        const curtain = document.getElementById('academic-curtain');
        if (curtain) curtain.style.display = 'none';
    }
}


document.addEventListener('DOMContentLoaded', () => {
    renderAcademicBlock();
    const courseSelect = document.getElementById('academic-course');
    const semesterSelect = document.getElementById('academic-semester');
    if (courseSelect) courseSelect.addEventListener('change', renderAcademicBlock);
    if (semesterSelect) semesterSelect.addEventListener('change', renderAcademicBlock);

    const academicCurtain = document.getElementById('academic-curtain');
    const academicGrid = document.getElementById('academic-subjects-grid');

    if (academicCurtain && academicGrid) {
        academicCurtain.addEventListener('click', () => {
            academicGrid.classList.toggle('expanded');
        });
    }

    const grid = document.getElementById('heatmap-grid');
    if (!grid) return;

    const totalWeeks = 52;
    const daysPerWeek = 7;
    const months = ['Січ', 'Лют', 'Бер', 'Квіт', 'Трав', 'Черв', 'Лип', 'Серп', 'Вер', 'Жовт', 'Лист', 'Груд'];

    for (let w = 0; w < totalWeeks; w++) {
        const weekCol = document.createElement('div');
        weekCol.className = 'heatmap-week';

        const today = new Date();
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - ((totalWeeks - 1 - w) * 7 + (today.getDay() || 7) - 1));


        for (let d = 0; d < daysPerWeek; d++) {
            const cell = document.createElement('div');
            cell.className = 'heatmap-cell';

            const cellDate = new Date(weekStart);
            cellDate.setDate(weekStart.getDate() + d);

            const dateStr = `${cellDate.getDate()} ${months[cellDate.getMonth()]}`;


            const rand = Math.random();
            let level = 0;
            if (rand > 0.85) level = 4;
            else if (rand > 0.70) level = 3;
            else if (rand > 0.50) level = 2;
            else if (rand > 0.25) level = 1;

            cell.classList.add(`level-${level}`);

            let statusText = 'Немає активності';
            if (level === 1) statusText = 'Низька активність';
            if (level === 2) statusText = 'Середня активність';
            if (level === 3) statusText = 'Висока активність';
            if (level === 4) statusText = 'Максимальна активність';

            cell.setAttribute('data-tooltip', `${dateStr}: ${statusText} (${level} балів)`);
            weekCol.appendChild(cell);
        }
        grid.appendChild(weekCol);
    }


    function applyEquippedItems() {
        const STORAGE_KEY = 'ksu_equipped_items';
        const equippedItems = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (!equippedItems) return;

        if (equippedItems.bg && equippedItems.bg !== 'null') {
            document.body.classList.add('has-custom-bg');
            document.body.style.backgroundImage = equippedItems.bg.includes('gradient') ? equippedItems.bg : `url('${equippedItems.bg}')`;
            if (equippedItems.bg.includes('url')) document.body.style.backgroundImage = equippedItems.bg;

            document.body.style.backgroundSize = 'cover';
            document.body.style.backgroundPosition = 'center';
            document.body.style.backgroundAttachment = 'fixed';
            document.body.style.backgroundRepeat = 'no-repeat';
        } else {
            document.body.classList.remove('has-custom-bg');
            document.body.style.backgroundImage = 'none';
            document.body.style.backgroundColor = '';
            document.body.style.background = '';
        }


        const avatarFrame = document.querySelector('.avatar-frame');
        if (avatarFrame) {
            if (equippedItems.frame) {
                avatarFrame.style.backgroundImage = `url('${equippedItems.frame}')`;
                avatarFrame.style.display = 'block';
            } else {
                avatarFrame.style.display = 'none';
            }
        }


        const avatarBadgeIcon = document.querySelector('.avatar-badge-icon');
        if (avatarBadgeIcon) {

            avatarBadgeIcon.textContent = equippedItems.badge || '🎓';
        }
    }


    applyEquippedItems();


    const settingsToggle = document.getElementById('settings-toggle');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettings = document.getElementById('close-settings');
    const saveSettings = document.querySelector('.btn-save-settings');

    if (settingsToggle && settingsModal && closeSettings) {
        const openModal = () => {

            const usernameInput = document.getElementById('settings-username');
            const locationInput = document.getElementById('settings-location');
            const discordInput = document.getElementById('settings-discord');
            const telegramInput = document.getElementById('settings-telegram');

            if (usernameInput) usernameInput.value = localStorage.getItem('ksu_user_name') || 'Вадим Волошин';
            if (locationInput) {
                const locationDisplay = document.querySelector('.user-location');
                let currentLoc = locationDisplay ? locationDisplay.textContent.replace('📍', '').replace('✏️', '').trim() : '';
                locationInput.value = currentLoc || localStorage.getItem('ksu_user_location') || 'м. Херсон, Україна';
            }

            settingsModal.classList.add('active');
        };

        settingsToggle.addEventListener('click', openModal);


        const tabBtns = document.querySelectorAll('.settings-tab-btn');
        const tabContents = document.querySelectorAll('.settings-tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;

                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                btn.classList.add('active');
                document.getElementById(`tab-${targetTab}`).classList.add('active');
            });
        });


        const colorOpts = document.querySelectorAll('.color-opt');
        colorOpts.forEach(opt => {
            opt.addEventListener('click', () => {
                colorOpts.forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                const color = opt.style.background;
                document.documentElement.style.setProperty('--accent-primary', color);
                localStorage.setItem('ksu_accent_color', color);
            });
        });


        closeSettings.addEventListener('click', () => {
            settingsModal.classList.remove('active');
        });

        window.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                settingsModal.classList.remove('active');
            }
        });
    }

    if (saveSettings) {
        saveSettings.addEventListener('click', () => {
            saveSettings.textContent = 'Збережено!';
            saveSettings.style.background = '#10b981';

            const username = document.getElementById('settings-username').value;
            const location = document.getElementById('settings-location').value;

            localStorage.setItem('ksu_user_name', username);
            localStorage.setItem('ksu_user_location', location);


            const nameDisplay = document.querySelector('.user-name');
            if (nameDisplay) nameDisplay.textContent = username;

            const locationDisplay = document.querySelector('.user-location');
            if (locationDisplay) {
                locationDisplay.innerHTML = `📍 ${location} <span class="edit-icon">✏️</span>`;
            }


            const gradesToggle = document.getElementById('toggle-grades');
            const academicSection = document.querySelector('.academic-module');
            if (academicSection && gradesToggle) {
                academicSection.style.display = gradesToggle.checked ? '' : 'none';
                localStorage.setItem('ksu_show_grades', gradesToggle.checked);
            }

            setTimeout(() => {
                saveSettings.textContent = 'Зберегти налаштування';
                saveSettings.style.background = '';
                settingsModal.classList.remove('active');
            }, 800);
        });
    }


    function loadStoredSettings() {
        const storedLocation = localStorage.getItem('ksu_user_location');
        const storedName = localStorage.getItem('ksu_user_name');
        const storedAccent = localStorage.getItem('ksu_accent_color');
        const showGrades = localStorage.getItem('ksu_show_grades') !== 'false';

        if (storedName) {
            const nameDisplay = document.querySelector('.user-name');
            if (nameDisplay) nameDisplay.textContent = storedName;
        }

        if (storedAccent) {
            document.documentElement.style.setProperty('--accent-primary', storedAccent);
            const colorOpt = Array.from(document.querySelectorAll('.color-opt')).find(opt => opt.style.background === storedAccent);
            if (colorOpt) {
                document.querySelectorAll('.color-opt').forEach(o => o.classList.remove('active'));
                colorOpt.classList.add('active');
            }
        }

        const locationDisplay = document.querySelector('.user-location');
        if (locationDisplay && storedLocation) {
            locationDisplay.innerHTML = `📍 ${storedLocation} <span class="edit-icon">✏️</span>`;
        }

        const academicSection = document.querySelector('.academic-module');
        const gradesToggle = document.getElementById('toggle-grades');

        if (academicSection) academicSection.style.display = showGrades ? '' : 'none';
        if (gradesToggle) gradesToggle.checked = showGrades;
    }

    loadStoredSettings();



    const widgetMap = {
        'contacts': document.querySelector('.contacts-module'),
        'ranking': document.querySelector('.rank-module'),
        'tip': document.querySelector('.tip-module'),
        'activity': document.querySelector('.stats-week-module'),
        'calendar': document.querySelector('.calendar-module'),
        'quests': document.querySelector('.quests-module')
    };

    const rightColumn = document.querySelector('.dashboard-right');

    function getSlotValue(i) {
        const saved = localStorage.getItem(`ksu_slot_${i}`);
        if (saved) return saved;
        const defaults = ['contacts', 'ranking', 'tip', 'activity', 'calendar', 'quests'];
        return defaults[i - 1] || 'none';
    }

    function renderWidgets() {
        if (!rightColumn) return;

        Object.values(widgetMap).forEach(widget => {
            if (widget && widget.parentNode) {
                widget.parentNode.removeChild(widget);
            }
        });

        const isPrivateView = window.location.pathname.includes('profile_private.html');

        if (isPrivateView) {

            if (widgetMap['contacts']) {
                widgetMap['contacts'].style.display = '';
                rightColumn.appendChild(widgetMap['contacts']);
            }
            if (widgetMap['activity']) {
                widgetMap['activity'].style.display = '';
                rightColumn.appendChild(widgetMap['activity']);
            }
            return;
        }


        for (let i = 1; i <= 6; i++) {
            const widgetName = getSlotValue(i);


            const selectEl = document.getElementById(`slot-${i}`);
            if (selectEl) {
                selectEl.value = widgetName;
            }


            if (widgetName !== 'none' && widgetMap[widgetName]) {
                const widget = widgetMap[widgetName];
                widget.style.display = '';
                rightColumn.appendChild(widget);
            }
        }
    }


    renderWidgets();


    const slots = [1, 2, 3, 4, 5, 6];
    slots.forEach(slotId => {
        const select = document.getElementById(`slot-${slotId}`);
        if (!select) return;

        select.addEventListener('change', (e) => {
            const newValue = e.target.value;
            const oldValue = getSlotValue(slotId);

            if (newValue === 'none') {
                localStorage.setItem(`ksu_slot_${slotId}`, newValue);
                renderWidgets();
                return;
            }

            for (let otherSlot = 1; otherSlot <= 6; otherSlot++) {
                if (otherSlot === slotId) continue;
                const otherValue = getSlotValue(otherSlot);
                if (otherValue === newValue) {
                    swapTargetSlot = otherSlot;
                    break;
                }
            }

            if (swapTargetSlot) {
                localStorage.setItem(`ksu_slot_${swapTargetSlot}`, oldValue);
                const otherSelect = document.getElementById(`slot-${swapTargetSlot}`);
                if (otherSelect) otherSelect.value = oldValue;
            }
            localStorage.setItem(`ksu_slot_${slotId}`, newValue);
            renderWidgets();
        });
    });


    const themeToggleBtn = document.getElementById('theme-toggle');
    const STORAGE_THEME_KEY = 'ksu_theme';

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_THEME_KEY, theme);


        if (themeToggleBtn) {
            const iconSpan = themeToggleBtn.querySelector('.nav-icon');
            if (iconSpan) {
                iconSpan.textContent = theme === 'light' ? '🌙' : '☀️';
            }
        }
    }


    const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || 'dark';
    applyTheme(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            applyTheme(next);
        });
    }


    const commentsList = document.getElementById('comments-list');
    const commentInput = document.getElementById('new-comment-text');
    const postBtn = document.getElementById('post-comment-btn');
    const commentsCountEl = document.getElementById('comments-count');
    const COMMENTS_KEY = 'ksu_profile_comments_names_v3';


    const defaultComments = [
        {
            id: 1,
            author: 'Іванов І.',
            avatar: '/img/profile_photo.jpg',
            text: '..................',
            date: '15 хв тому',
            likes: 12
        },
        {
            id: 2,
            author: 'Петров П.',
            avatar: '/img/profile_photo.jpg',
            text: '..................',
            date: '45 хв тому',
            likes: 5
        },
        {
            id: 3,
            author: 'Сидоров С.',
            avatar: '/img/profile_photo.jpg',
            text: '..................',
            date: '2 год тому',
            likes: 8
        },
        {
            id: 4,
            author: 'Коваленко К.',
            avatar: '/img/profile_photo.jpg',
            text: '..................',
            date: '3 год тому',
            likes: 24
        }
    ];

    function loadComments() {
        const stored = localStorage.getItem(COMMENTS_KEY);


        return stored ? JSON.parse(stored) : defaultComments;
    }

    function saveComments(comments) {
        localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
        renderComments();
    }

    function renderComments() {
        if (!commentsList) return;
        const comments = loadComments();

        if (commentsCountEl) commentsCountEl.textContent = comments.length;

        commentsList.innerHTML = '';

        comments.forEach(comment => {
            const div = document.createElement('div');
            div.className = 'comment-item';
            div.innerHTML = `
                <img src="${comment.avatar}" alt="${comment.author}" class="comment-avatar">
                <div style="flex: 1;">
                    <div class="comment-meta">
                        <span class="comment-author">${comment.author}</span>
                        <span class="comment-time">${comment.date}</span>
                    </div>
                    <div class="comment-text">${comment.text}</div>
                    <div class="comment-actions">
                        <button class="comment-action-btn">❤️ ${comment.likes || 0}</button>
                        <button class="comment-action-btn">Відповісти</button>
                    </div>
                </div>
            `;
            commentsList.appendChild(div);
        });
    }

    if (postBtn && commentInput) {
        postBtn.addEventListener('click', () => {
            const text = commentInput.value.trim();
            if (!text) return;

            const newComment = {
                id: Date.now(),
                author: localStorage.getItem('ksu_user_name') || 'Вадим Волошин',
                avatar: '/img/profile_photo.jpg',
                text: text,
                date: 'Щойно',
                likes: 0
            };

            const comments = loadComments();
            comments.unshift(newComment);
            saveComments(comments);

            commentInput.value = '';
        });
    }


    renderComments();
});
