const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");
const center = 160;
const scale = 120;

const rows = document.querySelectorAll("tr[data-x]");

if (rows.length > 0) {
    rSelect.value = String(Number( rows[rows.length - 1].dataset.r));
}

function drawGraph() {
    ctx.clearRect(0, 0, 320, 320);

    ctx.fillStyle = "#3399ff";


    ctx.fillRect(center, center - scale, scale / 2, scale);

    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, scale / 2, Math.PI, 1.5 * Math.PI);
    ctx.closePath();
    ctx.fill();


    ctx.beginPath();
    ctx.moveTo(center - scale, center);
    ctx.lineTo(center, center);
    ctx.lineTo(center, center + scale / 2);
    ctx.closePath();
    ctx.fill();


    ctx.strokeStyle = "black";
    ctx.beginPath();
    ctx.moveTo(10, center);
    ctx.lineTo(310, center);
    ctx.moveTo(center, 10);
    ctx.lineTo(center, 310);
    ctx.stroke();


    ctx.fillStyle = "black";
    ctx.font = "12px Arial";

    ctx.fillText("X", 305, 150);
    ctx.fillText("Y", 170, 15);

    const marks = [-1, -0.5, 0.5, 1];
    const labels = ["-R", "-R/2", "R/2", "R"];

    marks.forEach((value, i) => {
        const pos = center + value * scale;

        ctx.fillText(labels[i], pos - 10, center - 8);
        ctx.fillText(labels[i], center + 6, 2 * center - pos);

        ctx.beginPath();
        ctx.moveTo(pos, center - 4);
        ctx.lineTo(pos, center + 4);
        ctx.moveTo(center - 4, 2 * center - pos);
        ctx.lineTo(center + 4, 2 * center - pos);
        ctx.stroke();
    });


    const r = Number(rSelect.value);

    if (r > 0) {
        rows.forEach(row => {
            if (Number(row.dataset.r) !== r) return;

            const px = center + Number(row.dataset.x) * scale / r;
            const py = center - Number(row.dataset.y) * scale / r;

            ctx.fillStyle = row.dataset.hit === "true"
                ? "green" : "red";

            ctx.beginPath();
            ctx.arc(px, py, 4, 0, 2 * Math.PI);
            ctx.fill();
        });
    }
}

rSelect.addEventListener("change", drawGraph);

canvas.addEventListener("click", async event => {
    const r = Number(rSelect.value);

    if (!r) {
        alert("Сначала выберите R");
        return;
    }

    const rect = canvas.getBoundingClientRect();

    const px = (event.clientX - rect.left) * canvas.width / rect.width;
    const py = (event.clientY - rect.top) * canvas.height / rect.height;

    const x = (px - center) * r / scale;
    const y = (center - py) * r / scale;

    const url = new URL(form.action);

    url.searchParams.set("x", x.toFixed(5));
    url.searchParams.set("y", y.toFixed(5));
    url.searchParams.set("r", r);
    url.searchParams.set("source", "graph");

    try {
        const response = await fetch(url);

        if (!response.ok) {
            alert("Ошибка проверки");
            return;
        }

        window.location.href = form.action;

    } catch (error) {
        alert("Ошибка соединения с сервером");
    }
});

drawGraph();