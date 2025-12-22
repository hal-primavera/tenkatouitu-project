// Data Structure for Areas and Prefectures
// Status: 'open' = Available, 'filled' = Castle Lord Decided
const areas = [
    {
        name: "北海道・東北",
        leaderStatus: "open",
        prefectures: [
            { name: "北海道", status: "open" },
            { name: "青森県", status: "open" },
            { name: "岩手県", status: "open" },
            { name: "宮城県", status: "open" },
            { name: "秋田県", status: "open" },
            { name: "山形県", status: "open" },
            { name: "福島県", status: "open" }
        ]
    },
    {
        name: "関東",
        leaderStatus: "open",
        prefectures: [
            { name: "茨城県", status: "open" },
            { name: "栃木県", status: "open" },
            { name: "群馬県", status: "open" },
            { name: "埼玉県", status: "open" },
            { name: "千葉県", status: "open" },
            { name: "東京都", status: "open" },
            { name: "神奈川県", status: "open" }
        ]
    },
    {
        name: "甲信越・北陸",
        leaderStatus: "open",
        prefectures: [
            { name: "新潟県", status: "open" },
            { name: "富山県", status: "open" },
            { name: "石川県", status: "open" },
            { name: "福井県", status: "open" },
            { name: "山梨県", status: "open" },
            { name: "長野県", status: "open" }
        ]
    },
    {
        name: "東海",
        leaderStatus: "open",
        prefectures: [
            { name: "岐阜県", status: "open" },
            { name: "静岡県", status: "open" },
            { name: "愛知県", status: "open" },
            { name: "三重県", status: "open" }
        ]
    },
    {
        name: "近畿",
        leaderStatus: "open",
        prefectures: [
            { name: "滋賀県", status: "open" },
            { name: "京都府", status: "open" },
            { name: "大阪府", status: "open" },
            { name: "兵庫県", status: "open" },
            { name: "奈良県", status: "open" },
            { name: "和歌山県", status: "open" }
        ]
    },
    {
        name: "中国",
        leaderStatus: "open",
        prefectures: [
            { name: "鳥取県", status: "open" },
            { name: "島根県", status: "open" },
            { name: "岡山県", status: "open" },
            { name: "広島県", status: "open" },
            { name: "山口県", status: "open" }
        ]
    },
    {
        name: "四国",
        leaderStatus: "open",
        prefectures: [
            { name: "徳島県", status: "open" },
            { name: "香川県", status: "open" },
            { name: "愛媛県", status: "open" },
            { name: "高知県", status: "open" }
        ]
    },
    {
        name: "九州・沖縄",
        leaderStatus: "open",
        prefectures: [
            { name: "福岡県", status: "open" },
            { name: "佐賀県", status: "open" },
            { name: "長崎県", status: "open" },
            { name: "熊本県", status: "open" },
            { name: "大分県", status: "open" },
            { name: "宮崎県", status: "open" },
            { name: "鹿児島県", status: "open" },
            { name: "沖縄県", status: "open" }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initMap();
    initFAQ();
    initModal();
    initForm();
    initVolunteer();
});

function initVolunteer() {
    const volunteerCard = document.getElementById('volunteer-staff-card');
    if (volunteerCard) {
        volunteerCard.addEventListener('click', () => {
            openModal("全国", "ボランティアスタッフ");
        });
    }
}

// 1. Initialize Japan Map Accordion
function initMap() {
    const mapContainer = document.getElementById('japan-map');

    areas.forEach((area, index) => {
        // Create Area Group
        const group = document.createElement('div');
        group.className = 'area-group';

        // Header
        const header = document.createElement('div');
        header.className = 'area-header';
        header.innerHTML = `<span>${area.name}</span><span class="toggle-icon">+</span>`;

        // Content
        const content = document.createElement('div');
        content.className = 'area-content';

        // --- Area Leader Banner (Method Update) ---
        const leaderBanner = document.createElement('div');
        leaderBanner.className = `area-leader-banner ${area.leaderStatus === 'filled' ? 'filled' : ''}`;

        if (area.leaderStatus === 'filled') {
            leaderBanner.innerHTML = `<span class="leader-icon">代官</span> <span class="leader-text">${area.name} 代官(エリアリーダー) (決定済)</span>`;
            // No click event
        } else {
            leaderBanner.innerHTML = `<span class="leader-icon">代官</span> <span class="leader-text">${area.name} 代官(エリアリーダー) 立候補</span> <span class="arrow">→</span>`;
            leaderBanner.onclick = () => openModal(area.name + "エリア", "代官(エリアリーダー)");
        }
        content.appendChild(leaderBanner);
        // ------------------------------------------

        // Prefectures Grid Wrapper
        const grid = document.createElement('div');
        grid.className = 'pref-grid';

        area.prefectures.forEach(pref => {
            const btn = document.createElement('button');
            btn.className = `pref-btn ${pref.status === 'filled' ? 'filled' : ''}`;
            btn.textContent = pref.name;

            if (pref.status === 'filled') {
                btn.disabled = true;
            } else {
                btn.onclick = () => openModal(pref.name, "城主");
            }

            grid.appendChild(btn);
        });

        content.appendChild(grid); // Add grid to content

        // Toggle Logic
        header.addEventListener('click', () => {
            const isActive = content.classList.contains('active');

            document.querySelectorAll('.area-content').forEach(c => c.classList.remove('active'));
            document.querySelectorAll('.toggle-icon').forEach(i => i.textContent = '+');

            if (!isActive) {
                content.classList.add('active');
                header.querySelector('.toggle-icon').textContent = '-';
            }
        });

        group.appendChild(header);
        group.appendChild(content);
        mapContainer.appendChild(group);
    });
}


// 2. FAQ Accordion
function initFAQ() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(q => {
        q.addEventListener('click', () => {
            const answer = q.nextElementSibling;
            answer.classList.toggle('show');
        });
    });
}

// 3. Modal Logic
const modal = document.getElementById('app-modal');
const closeModal = document.querySelector('.close-modal');
const formPrefInput = document.getElementById('form-prefecture');
const formRoleInput = document.getElementById('form-role');

function openModal(placeName, role = "城主") {
    formPrefInput.value = placeName;
    formRoleInput.value = role;

    const targetLeaderGroup = document.getElementById('target-leader-group');
    const targetLeaderInput = document.getElementById('target-leader-input');

    if (role === 'ボランティアスタッフ') {
        document.getElementById('modal-title').textContent = `ボランティアスタッフ 応募`;
        targetLeaderGroup.style.display = 'block';
        targetLeaderInput.required = true;
        formPrefInput.value = '全国(ボランティア)'; // Default or could be left blank
    } else {
        document.getElementById('modal-title').textContent = `${placeName} ${role} 立候補`;
        targetLeaderGroup.style.display = 'none';
        targetLeaderInput.required = false;
        targetLeaderInput.value = ''; // Clear it
    }

    modal.style.display = 'block';
}

function initModal() {
    closeModal.onclick = () => {
        modal.style.display = 'none';
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }
}

// 4. Form Submission (Mock + GAS Integration Point)
function initForm() {
    const form = document.getElementById('application-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Visual Feedback
        const btn = form.querySelector('.submit-btn');
        const originalText = btn.textContent;
        btn.textContent = '送信中...';
        btn.disabled = true;

        // Simulate API Call (Replace this with actual Fetch to GAS)
        console.log("Form Data Submitted:", data);

        // TODO: Replace with actual fetch call
        // const GOOGLE_SCRIPT_URL = 'YOUR_DEPLOYMENT_URL';
        // fetch(GOOGLE_SCRIPT_URL, { 
        //     method: 'POST', 
        //     body: JSON.stringify(data)
        // })...

        setTimeout(() => {
            alert('立候補を受け付けました。\n総大将からの連絡をお待ちください。');
            form.reset();
            modal.style.display = 'none';
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    });
}
