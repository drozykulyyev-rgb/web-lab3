const form = document.querySelector("form");
const checkboxes = document.querySelectorAll('input[name="x"]');
const yInput = document.querySelector('input[name="y"]');
const rSelect = document.querySelector('select[name="r"]');

checkboxes.forEach(checkbox => {
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            checkboxes.forEach(other => {
                if (other !== checkbox) {
                    other.checked = false;
                }
            });
        }
    });
});

function isValidY(value) {
    if (value.length > 1024 || !/^[+-]?\d+(\.\d+)?$/.test(value)) {
        return false;
    }

    const integerPart = BigInt(value.split(".")[0]);

    return integerPart > -3n && integerPart < 3n;
}

form.addEventListener("submit", event => {
    const x = document.querySelector('input[name="x"]:checked');
    const yText = yInput.value.trim()
        .replace("−", "-")
        .replace(",", ".");
    const r = rSelect.value;

    if (!x) {
        event.preventDefault();
        alert("Выберите X");
        return;
    }

    if (!isValidY(yText)) {
        event.preventDefault();
        alert("Введите Y от -3 до 3, не включая границы");
        return;
    }

    if (!r) {
        event.preventDefault();
        alert("Выберите R");
        return;
    }

    yInput.value = yText;
});
