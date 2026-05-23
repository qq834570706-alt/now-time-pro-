const input = document.getElementById('timeInput');

input.addEventListener('input', () => {
  let v = input.value.replace(/[^\d:]/g, '');
  if (v.length === 2 && !v.includes(':')) {
    v = v[0] + v[1] + ':';
  }
  input.value = v.slice(0, 5);
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') queryTime();
});

function queryTime() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const ms = String(now.getMilliseconds()).padStart(3, '0');

  const days = ['日', '一', '二', '三', '四', '五', '六'];
  const day = days[now.getDay()];

  const userInput = input.value.trim();
  let detail = '';

  if (userInput && /^\d{1,2}:\d{2}$/.test(userInput)) {
    const [uh, um] = userInput.split(':').map(Number);
    const inputMin = uh * 60 + um;
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const diff = nowMin - inputMin;

    if (diff === 0) {
      detail = '你输入的时间就是现在，你是时空大师。';
    } else if (diff > 0) {
      const dh = Math.floor(diff / 60);
      const dm = diff % 60;
      detail = `距离你输入的时间已过 ${dh > 0 ? dh + '小时' : ''}${dm}分钟。`;
    } else {
      const abs = -diff;
      const dh = Math.floor(abs / 60);
      const dm = abs % 60;
      detail = `距离你输入的时间还有 ${dh > 0 ? dh + '小时' : ''}${dm}分钟。`;
    }
  } else if (userInput) {
    detail = '校准参数格式异常，请输入 HH:mm 格式。';
  } else {
    detail = '未输入校准参数，已返回当前时间。';
  }

  document.getElementById('resultTime').textContent = `${h}:${m}:${s}`;
  document.getElementById('resultDetail').textContent = `星期${day} · ${detail}`;

  const result = document.getElementById('result');
  result.classList.remove('hidden');
  result.style.animation = 'none';
  result.offsetHeight;
  result.style.animation = 'fadeIn 0.4s ease';
}
