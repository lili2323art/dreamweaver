document.addEventListener('DOMContentLoaded', () => {
    initDate();
    initCharCount();
    loadEpic();
});

// Initialize current date
function initDate() {
    const dateElement = document.getElementById('currentDate');
    const now = new Date();
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    dateElement.textContent = now.toLocaleDateString('zh-CN', options).replace(/\//g, '.');
}

// Character count
function initCharCount() {
    const textarea = document.getElementById('dreamInput');
    const countDisplay = document.querySelector('.char-count');

    textarea.addEventListener('input', () => {
        const length = textarea.value.length;
        countDisplay.textContent = `${length} 字`;
    });
}

// Submit Dream
async function submitDream() {
    const textarea = document.getElementById('dreamInput');
    const submitBtn = document.getElementById('submitBtn');
    const statusDiv = document.getElementById('submitStatus');
    const dreamContent = textarea.value.trim();

    if (!dreamContent) {
        showStatus('请先描述你的梦境...', 'error');
        return;
    }

    // UI Loading State
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loader" style="width: 20px; height: 20px; border-width: 2px;"></span> 正在织入...';
    submitBtn.disabled = true;
    statusDiv.classList.add('hidden');

    try {
        // Simulate API call or call actual API
        // For MVP without backend running, we can simulate success
        // const response = await fetch('http://localhost:8000/api/submit-summary', { ... });
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success
        textarea.value = '';
        document.querySelector('.char-count').textContent = '0 字';
        showStatus('✅ 梦境已成功织入全球潜意识网络', 'success');
        
        // Update dream count (mock)
        const countEl = document.getElementById('dreamCount');
        if (countEl.textContent !== '--') {
            countEl.textContent = parseInt(countEl.textContent) + 1;
        }

    } catch (error) {
        console.error('Error submitting dream:', error);
        showStatus('❌ 连接潜意识网络失败，请稍后重试', 'error');
    } finally {
        // Reset Button
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
    }
}

// Load Daily Epic
async function loadEpic() {
    const epicContent = document.getElementById('epicContent');
    const dreamCount = document.getElementById('dreamCount');

    try {
        // Simulate API call
        // const response = await fetch('http://localhost:8000/api/today-epic');
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock Data for MVP display
        const mockEpic = {
            title: "群星的低语与深海的呼吸",
            content: "昨夜，全球的梦境编织成了一张巨大的网。无数人梦见了深蓝色的海洋，海面平静如镜，倒映着从未见过的璀璨星空。有人在海底行走，不需要呼吸，身边游过发光的透明生物；有人在云端漫步，脚下的云朵如同棉花糖般柔软。\n\n一种共同的情绪在梦中蔓延：那是对未知的渴望，也是对归宿的宁静。光成为了连接彼此的纽带，无论是在深海还是星空，那束温暖的光始终指引着方向。我们似乎正在共同等待着什么，一场即将到来的觉醒，或是久别重逢的拥抱。",
            count: 1248
        };

        renderEpic(mockEpic);

    } catch (error) {
        console.error('Error loading epic:', error);
        epicContent.innerHTML = '<p>无法连接到梦境档案库...</p>';
    }
}

function renderEpic(data) {
    const epicContent = document.getElementById('epicContent');
    const dreamCount = document.getElementById('dreamCount');

    epicContent.innerHTML = `
        <h3>${data.title}</h3>
        <p>${data.content}</p>
    `;
    epicContent.classList.remove('loading');
    
    // Animate count
    dreamCount.textContent = data.count;
}

function showStatus(message, type) {
    const statusDiv = document.getElementById('submitStatus');
    statusDiv.textContent = message;
    statusDiv.className = `status-message ${type}`;
    statusDiv.classList.remove('hidden');
    
    // Auto hide after 3 seconds
    if (type === 'success') {
        setTimeout(() => {
            statusDiv.classList.add('hidden');
        }, 3000);
    }
}
