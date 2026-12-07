const time = document.getElementById('time');
const start = document.getElementById('start');
const lap = document.getElementById('lap');
const status = document.getElementById('status');
let running = false, elapsed = 0, started = 0, frame = 0, previousLap = 0, count = 0;
const pad = (n, size = 2) => String(n).padStart(size, '0');
function format(ms) {
    ms = Math.floor(ms);
    return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)}.${pad(ms % 1000, 3)}`;
}
function current() { return elapsed + (running ? performance.now() - started : 0); }
function render() {
    const [whole, fraction] = format(current()).split('.');
    time.innerHTML = `${whole}<span>.${fraction}</span>`;
}
function tick() { render(); if (running) frame = requestAnimationFrame(tick); }
start.addEventListener('click', () => {
    if (running) {
        elapsed = current(); running = false; cancelAnimationFrame(frame);
        start.textContent = 'Resume'; status.textContent = '● PAUSED'; lap.disabled = true; render();
    } else {
        started = performance.now(); running = true;
        start.textContent = 'Pause'; status.textContent = '● RUNNING'; lap.disabled = false; tick();
    }
});
document.getElementById('reset').addEventListener('click', () => {
    running = false; cancelAnimationFrame(frame); elapsed = previousLap = count = 0;
    start.textContent = 'Start'; status.textContent = '● READY'; lap.disabled = true;
    document.getElementById('laps').replaceChildren(); document.getElementById('count').textContent = '0 LAPS';
    document.getElementById('empty').hidden = false; render();
});
lap.addEventListener('click', () => {
    if (!running) return;
    const total = current(), split = total - previousLap; previousLap = total; count++;
    const row = document.createElement('tr');
    [pad(count), format(split), format(total)].forEach(value => { const cell = row.insertCell(); cell.textContent = value; });
    document.getElementById('laps').prepend(row);
    document.getElementById('count').textContent = `${count} ${count === 1 ? 'LAP' : 'LAPS'}`;
    document.getElementById('empty').hidden = true;
});
