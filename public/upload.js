const form = 
document.querySelector("form");
form.addEventListener("submit", async(e)=> {
    e.preventDefault();
    const formData = new FormData(form);
    try {
        const res = await fetch("/api/upload", {
            method:"POST",
            body:formData
        });
        const data = await res.json();
        console.log(data);
        showMessage("Upload successful!");
        form.reset();
    } catch (err) {
        console.error(err);
        showMessage("Upload Failed!!");
    }
})
function showMessage(msg) {
    const div = document.createElement("div");
    div.innerText = msg;
    div.style.marginTop = "15px";
    div.style.color = "#22c55e"

    document.querySelector(".up-con").appendChild(div);
    setTimeout(()=> {
        div.remove();
    }, 3000);
}
