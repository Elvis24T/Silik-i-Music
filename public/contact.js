

const form = 
document.getElementById("ContactForm");
const status = 
document.getElementById("status");
// submitting
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    // change button
    const btn = form.querySelector("button[type='submit'");
    btn.textContent = "Sending...";
    btn.disabled = true;

    const formData = {
        name:form.name.value.trim(),
        email:form.email.value.trim(),
        message:form.message.value.trim()
    };
    try {
        const res = await
        fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.message);
        }
        status.textContent = data.message;
        status.className = "success"
        form.reset();
    } catch (err) {
        status.textContent = err.message || "something went wrong!!"; 
        status.className = "error"
    } finally {
        // restore button
        btn.textContent = "Send Message";
        btn.disabled = false;
    }
});
