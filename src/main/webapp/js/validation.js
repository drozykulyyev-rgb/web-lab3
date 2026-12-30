const form = document.querySelector("form");
const checkboxes = document.querySelectorAll('input[name="x"]');
const yInput = document.querySelector('input[name="y"]');
const rSelect = document.querySelector('select[name="r"]');

checkboxes.forEach(checkbox=> {
    checkbox.addEventListener("change",() => {
        if(checkbox.checked ){
            checkboxes.forEach(other => {
                if (other !== checkbox)
                {other.checked = false;

                }
            });
    
         }

    });


});


form.addEventListener("submit" , event => {
    const x= document.querySelector('input[name="x"]:checked');
    const yText= yInput.value.trim().replace(",",".");
    const r= rSelect.value;


    if(!x){
        event.preventDefault();
        alert("Выберете X");
        return;
    }

if (!/^[+-]?0*[0-2](\.\d+)?$/.test(yText)
        || yText.length > 1024) {
    event.preventDefault();
    alert("Введите Y от -3 до 3, не включая границы");
    return;
}

    if (!r)
    {
        event.preventDefault();
        alert("Выьерете R");
        return;
    }

    yInput.value = yText;




})