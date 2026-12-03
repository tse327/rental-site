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
