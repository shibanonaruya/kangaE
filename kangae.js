const gasPrice = document.getElementById('gasPrice');
const electricPrice = document.getElementById('electricPrice');
const distance = document.getElementById('distance');
const initial = { gas: 183, electric: 31, distance: 10000 };

function update() {
  const gas = Number(gasPrice.value);
  const electric = Number(electricPrice.value);
  const annualKm = Number(distance.value);
  const totalKm = annualKm * 5; // 5年間の総走行距離

  document.getElementById('gasPriceText').textContent = gas + ' 円/L';
  document.getElementById('electricPriceText').textContent = electric + ' 円/kWh';
  document.getElementById('distanceText').textContent = annualKm.toLocaleString() + ' km';
  document.getElementById('assumptionDistance').textContent = annualKm.toLocaleString() + ' km';

  const ev = 350 + (totalKm / 7 * electric / 10000);
  const gasoline = 250 + (totalKm / 15 * gas / 10000);
  const max = 700;

  document.getElementById('evValue').textContent = '約 ' + Math.round(ev) + ' 万円';
  document.getElementById('gasValue').textContent = '約 ' + Math.round(gasoline) + ' 万円';
  document.getElementById('evBar').style.height = Math.min(ev / max * 100, 100) + '%';
  document.getElementById('gasBar').style.height = Math.min(gasoline / max * 100, 100) + '%';

  const diff = Math.round(Math.abs(ev - gasoline));
  document.getElementById('winner').textContent =
    (ev < gasoline ? '電気自動車' : 'ガソリン車') + 'が約' + diff + '万円お得';

  document.getElementById('evRunning').textContent = Math.round(ev - 350) + '万円';
  document.getElementById('gasRunning').textContent = Math.round(gasoline - 250) + '万円';
  document.getElementById('evTotal').textContent = Math.round(ev) + '万円';
  document.getElementById('gasTotal').textContent = Math.round(gasoline) + '万円';
}

gasPrice.addEventListener('input', update);
electricPrice.addEventListener('input', update);
distance.addEventListener('input', update);

document.getElementById('reset').addEventListener('click', () => {
  gasPrice.value = initial.gas;
  electricPrice.value = initial.electric;
  distance.value = initial.distance;
  update();
});

document.querySelectorAll('[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b === btn));
    const graph = document.getElementById('graph');
    const detail = document.getElementById('detail');
    graph.style.display = btn.dataset.tab === 'graph' ? 'flex' : 'none';
    detail.style.display = btn.dataset.tab === 'detail' ? 'block' : 'none';
  });
});

document.getElementById('newQuestion').addEventListener('click', () => {
  const input = document.getElementById('followInput');
  input.focus();
  input.placeholder = '図解したい内容を入力してください...';
});

document.getElementById('followForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('followInput');
  if (!input.value.trim()) return;
  alert('デモ画面です。入力内容：「' + input.value.trim() + '」\nAI APIを接続すると、ここで新しい図解を生成できます。');
  input.value = '';
});

document.getElementById('share').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    alert('ページURLをコピーしました');
  } catch {
    alert('このページのURLをコピーしてください');
  }
});

document.getElementById('search').addEventListener('input', e => {
  const keyword = e.target.value.toLowerCase();
  document.querySelectorAll('#history button').forEach(b => {
    b.style.display = b.textContent.toLowerCase().includes(keyword) ? 'block' : 'none';
  });
});

update();
