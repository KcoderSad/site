document.addEventListener('DOMContentLoaded', () => {
    const pages = document.querySelectorAll('.page');
    const goToPage = (id) => {
        pages.forEach(p => p.classList.remove('active'));
        document.querySelector(id).classList.add('active');
    };

    document.querySelectorAll('.nav-item').forEach(link => {
        link.onclick = (e) => { e.preventDefault(); goToPage(link.getAttribute('href')); };
    });
    document.getElementById('startBtn').onclick = () => goToPage('#quiz');

    // ТЕСТ: 4 вопроса для высокой точности
    const questions = [
        { q: "Основная сфера?", opts: [{t: "Цифры", v: "it"}, {t: "Жизнь", v: "bio"}, {t: "Техника", v: "tech"}] },
        { q: "Где вы?", opts: [{t: "В помещении/VR", v: "vr"}, {t: "На улице/В движении", v: "out"}] },
        { q: "Ваша роль?", opts: [{t: "Творец", v: "create"}, {t: "Контролер", v: "check"}] },
        { q: "Масштаб?", opts: [{t: "Глобальный", v: "global"}, {t: "Частный", v: "local"}] }
    ];

    let step = 0, answers = [];

    window.renderQuiz = () => {
        document.getElementById('progress-fill').style.width = (step / questions.length) * 100 + "%";
        let q = questions[step];
        document.getElementById('q-text').innerText = q.q;
        let container = document.getElementById('q-options');
        container.innerHTML = "";
        q.opts.forEach(o => {
            let btn = document.createElement('button');
            btn.innerText = o.t;
            btn.onclick = () => { answers.push(o.v); step++; (step < questions.length) ? renderQuiz() : showResult(); };
            container.appendChild(btn);
        });
    };

    function showResult() {
        document.getElementById('quiz-content').style.display = 'none';
        let resBox = document.getElementById('quiz-result');
        resBox.style.display = 'block';
        let n = document.getElementById('res-name'), d = document.getElementById('res-desc');

        const a = answers.join(' ');
        
        // ЛОГИКА 12 ПРОФЕССИЙ (Уникальные комбинации)
        if (a.includes("it vr create global")) { n.innerText = "Зодчий Метавселенных"; d.innerText = "Создание целых миров в VR."; }
        else if (a.includes("it vr check global")) { n.innerText = "Этик тех-систем"; d.innerText = "Контроль за поведением ИИ."; }
        else if (a.includes("it out check local")) { n.innerText = "Детектив данных"; d.innerText = "Расследование киберпреступлений."; }
        else if (a.includes("it vr check local")) { n.innerText = "Виртуальный юрист"; d.innerText = "Защита цифровых прав."; }
        
        else if (a.includes("bio out create global")) { n.innerText = "Климат-инженер"; d.innerText = "Восстановление экосистемы планеты."; }
        else if (a.includes("bio out create local")) { n.innerText = "Сити-фермер"; d.innerText = "Озеленение городов и еда на крышах."; }
        else if (a.includes("bio vr create local")) { n.innerText = "Дизайнер генома"; d.innerText = "Редактирование ДНК в лаборатории."; }
        else if (a.includes("bio out check local")) { n.innerText = "Биохакер"; d.innerText = "Оптимизация здоровья людей."; }
        
        else if (a.includes("tech out check local")) { n.innerText = "Кибер-техник"; d.innerText = "Обслуживание персональных роботов."; }
        else if (a.includes("tech vr create local")) { n.innerText = "Телехирург"; d.innerText = "Дистанционные операции через роботов."; }
        else if (a.includes("tech out create global")) { n.innerText = "Космо-гид"; d.innerText = "Освоение новых горизонтов за пределами Земли."; }
        else if (a.includes("tech vr create global")) { n.innerText = "Архитектор ИИ"; d.innerText = "Разработка глобальных систем управления."; }
        
        else { n.innerText = "Инноватор будущего"; d.innerText = "Вы подходите для самых смелых междисциплинарных задач."; }
    }

    window.resetQuiz = () => { step = 0; answers = []; document.getElementById('quiz-content').style.display = 'block'; document.getElementById('quiz-result').style.display = 'none'; renderQuiz(); };
    renderQuiz();
});

const jobDetails = {
    "Архитектор ИИ": `
        <p><strong>О профессии:</strong> Создает сложные нейронные сети и "мозги" для беспилотников и умных городов.</p>
        <ul>
            <li><b>Что делает:</b> Проектирует алгоритмы принятия решений, обучает модели ИИ.</li>
            <li><b>Навыки:</b> Высшая математика, Python, глубокое обучение (Deep Learning).</li>
            <li><b>Будущее:</b> К 2030 году ИИ станет основой всей мировой экономики.</li>
        </ul>`,
    
    "Детектив данных": `
        <p><strong>О профессии:</strong> Расследует цифровые преступления и находит скрытые закономерности там, где другие видят хаос.</p>
        <ul>
            <li><b>Что делает:</b> Анализирует Big Data, ищет аномалии, предотвращает утечки и кибератаки.</li>
            <li><b>Навыки:</b> SQL, кибербезопасность, криминалистика.</li>
            <li><b>Будущее:</b> Станет ключевой ролью в борьбе с фейками и цифровым мошенничеством.</li>
        </ul>`,

    "Этик тех-систем": `
        <p><strong>О профессии:</strong> Выступает моральным компасом для роботов и алгоритмов.</p>
        <ul>
            <li><b>Что делает:</b> Решает дилеммы (например, кого спасать беспилотнику), следит за отсутствием дискриминации в коде.</li>
            <li><b>Навыки:</b> Философия, право, основы программирования.</li>
            <li><b>Будущее:</b> Необходим для предотвращения "восстания машин" и защиты прав человека.</li>
        </ul>`,

    "Дизайнер генома": `
        <p><strong>О профессии:</strong> "Программист" живой материи, исправляющий ошибки природы.</p>
        <ul>
            <li><b>Что делает:</b> Редактирует ДНК для лечения болезней и создания растений с заданными свойствами.</li>
            <li><b>Навыки:</b> Биоинженерия, генетика, технология CRISPR.</li>
            <li><b>Будущее:</b> Поможет победить рак и наследственные заболевания.</li>
        </ul>`,

    "Биохакер": `
        <p><strong>О профессии:</strong> Инженер собственного тела, расширяющий границы человеческих возможностей.</p>
        <ul>
            <li><b>Что делает:</b> Внедряет импланты, настраивает биоритмы, оптимизирует работу мозга.</li>
            <li><b>Навыки:</b> Фармакология, электроника, нутрициология.</li>
            <li><b>Будущее:</b> Человечество перейдет к этапу "Человек 2.0" с дополненным зрением и памятью.</li>
        </ul>`,

    "Телехирург": `
        <p><strong>О профессии:</strong> Врач, спасающий жизни на расстоянии тысяч километров.</p>
        <ul>
            <li><b>Что делает:</b> Управляет медицинским роботом-манипулятором через VR-интерфейс.</li>
            <li><b>Навыки:</b> Микрохирургия, управление робототехникой, стрессоустойчивость.</li>
            <li><b>Будущее:</b> Позволит проводить операции в космосе или в труднодоступных точках Земли.</li>
        </ul>`,

    "Сити-фермер": `
        <p><strong>О профессии:</strong> Превращает мегаполисы в цветущие сады и решает проблему голода.</p>
        <ul>
            <li><b>Что делает:</b> Проектирует вертикальные фермы на крышах и стенах небоскребов.</li>
            <li><b>Навыки:</b> Агропоника, автоматизация, экологический дизайн.</li>
            <li><b>Будущее:</b> Еда будет выращиваться в соседнем доме, а не привозиться за тысячи км.</li>
        </ul>`,

    "Климат-инженер": `
        <p><strong>О профессии:</strong> Дирижер земной атмосферы, спасающий планету от перегрева.</p>
        <ul>
            <li><b>Что делает:</b> Создает системы поглощения углерода и управляет солнечным излучением.</li>
            <li><b>Навыки:</b> Метеорология, геофизика, экологическое право.</li>
            <li><b>Будущее:</b> Критически важная роль для выживания человечества в условиях глобального потепления.</li>
        </ul>`,

    "Кибер-техник": `
        <p><strong>О профессии:</strong> Тот, кто починит вашего домашнего робота или бионический протез.</p>
        <ul>
            <li><b>Что делает:</b> Ремонтирует механику, обновляет прошивки, калибрует сенсоры.</li>
            <li><b>Навыки:</b> Схемотехника, 3D-печать запчастей, программирование контроллеров.</li>
            <li><b>Будущее:</b> Заменит современных автомехаников в мире, полном андроидов.</li>
        </ul>`,

    "Космо-гид": `
        <p><strong>О профессии:</strong> Экскурсовод по Млечному Пути для первых туристов.</p>
        <ul>
            <li><b>Что делает:</b> Обеспечивает безопасность в невесомости, рассказывает об истории освоения космоса.</li>
            <li><b>Навыки:</b> Астрономия, медицина катастроф, психология.</li>
            <li><b>Будущее:</b> С развитием SpaceX и Blue Origin станет массовой профессией.</li>
        </ul>`,

    "Зодчий миров": `
        <p><strong>О профессии:</strong> Создатель цифровых реальностей, в которых люди будут проводить полжизни.</p>
        <ul>
            <li><b>Что делает:</b> Проектирует законы физики, архитектуру и социальные правила в метавселенных.</li>
            <li><b>Навыки:</b> Unreal Engine/Unity, архитектурное проектирование, геймдизайн.</li>
            <li><b>Будущее:</b> Виртуальная недвижимость станет дороже реальной.</li>
        </ul>`,

    "Виртуальный юрист": `
        <p><strong>О профессии:</strong> Защитник прав аватаров и цифровой собственности.</p>
        <ul>
            <li><b>Что делает:</b> Решает споры об авторстве NFT, защищает данные в облаке, пишет смарт-контракты.</li>
            <li><b>Навыки:</b> Международное право, блокчейн, этика.</li>
            <li><b>Будущее:</b> Юриспруденция полностью перейдет в онлайн-формат и алгоритмы.</li>
        </ul>`
};

// Элементы
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.querySelector(".close-btn");

// Клик по карточке
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h3').innerText;
        const description = jobDetails[title] || "Описание скоро появится...";
        
        modalBody.innerHTML = `
            <h2 style="color: #4ecca3;">${title}</h2>
            <p style="line-height: 1.6; font-size: 1.1rem;">${description}</p>
        `;
        modal.style.display = "block";
    });
});

// Закрытие
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if(e.target == modal) modal.style.display = "none"; };