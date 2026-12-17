function selectHelpCategory(category, btnEl) {
    currentHelpCategory = category;
    document.querySelectorAll('.help-tab-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    filterHelpContent();
}

let currentHelpCategory = 'all';

function filterHelpContent() {
    const keyword = (document.getElementById('helpSearchInput')?.value || '').trim().toLowerCase();
    const cards = document.querySelectorAll('#helpSectionsContainer .help-topic-card');
    let visibleCount = 0;

    cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const matchesCategory = (currentHelpCategory === 'all' || cat === currentHelpCategory);
        const text = (card.innerText || '').toLowerCase();
        const matchesKeyword = (!keyword || text.includes(keyword));

        if (matchesCategory && matchesKeyword) {
            card.classList.remove('d-none');
            visibleCount++;
        } else {
            card.classList.add('d-none');
        }
    });

    const noResultEl = document.getElementById('helpNoResult');
    if (noResultEl) {
        noResultEl.classList.toggle('d-none', visibleCount > 0);
    }
}

function resetHelpFilter() {
    currentHelpCategory = 'all';
    const input = document.getElementById('helpSearchInput');
    if (input) input.value = '';
    document.querySelectorAll('.help-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-cat') === 'all');
    });
    filterHelpContent();
}

function copyWechat(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            alert('✅ 微信号 ' + text + ' 已复制！\n请打开微信添加好友。');
        }).catch(() => { fallbackCopyTextToClipboard(text); });
    } else {
        fallbackCopyTextToClipboard(text);
    }
}

function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        const successful = document.execCommand('copy');
        if (successful) { alert('✅ 微信号 ' + text + ' 已复制！'); }
        else { alert('❌ 复制失败，请手动长按复制：' + text); }
    } catch (err) {
        alert('❌ 复制失败，请手动长按复制：' + text);
    }
    document.body.removeChild(textArea);
}
// 若日後有自建或第三方計數 API（預期回傳 JSON 如 { "count": 123 }），可填入網址；留空則使用本機累計
const VISIT_COUNTER_ENDPOINT = '';

async function initVisitCounter() {
    const counterEl = document.getElementById('visitCounter');
    if (!counterEl) return;

    // 1. 若有設定外部計數接口，優先向後端/服務取得全站累計數
    if (VISIT_COUNTER_ENDPOINT) {
        try {
            const pageKey = encodeURIComponent(window.location.pathname || '/help.html');
            const sep = VISIT_COUNTER_ENDPOINT.includes('?') ? '&' : '?';
            const res = await fetch(`${VISIT_COUNTER_ENDPOINT}${sep}page=${pageKey}`, {
                cache: 'no-store'
            });
            if (res.ok) {
                const data = await res.json();
                if (typeof data.count === 'number') {
                    counterEl.textContent = data.count.toLocaleString();
                    return;
                }
            }
        } catch (err) {
            // 若外部服務失敗或被攔截，退回本機計數避免畫面卡在「--」
        }
    }

    // 2. 無外部接口或請求失敗時，使用本機 localStorage 記錄該瀏覽器訪問次數
    try {
        const storageKey = 'anzu_local_visits_' + (window.location.pathname || 'help');
        const current = parseInt(localStorage.getItem(storageKey) || '0', 10);
        const nextCount = (Number.isNaN(current) ? 0 : current) + 1;
        localStorage.setItem(storageKey, String(nextCount));
        counterEl.textContent = `${nextCount.toLocaleString()}（本机）`;
    } catch (e) {
        counterEl.textContent = '1（本机）';
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVisitCounter);
} else {
    initVisitCounter();
}
