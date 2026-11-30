    document.addEventListener("DOMContentLoaded", () => {
        const form = document.getElementById("reservationForm");
        const statusBox = document.getElementById("formStatus");
        const submitBtn = document.getElementById("submitBtn");
        const dateInput = document.getElementById("date");
    
        if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
        }
    
        function setFieldError(fieldId, message) {
        const input = document.getElementById(fieldId);
        const errorEl = document.querySelector(`.error-msg[data-for="${fieldId}"]`);
        if (input) {
            input.classList.toggle("invalid", Boolean(message));
        }
        if (errorEl) {
            errorEl.textContent = message || "";
        }
        }
    
        function validateForm() {
        let valid = true;
    
        const fullName = document.getElementById("name")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim() || "";
        const phone = document.getElementById("phone")?.value.trim() || "";
        const resDate = document.getElementById("date")?.value.trim() || "";
        const guests = Number(document.getElementById("guests")?.value || 0);
    
        if (fullName.length < 2) {
            setFieldError("name", "Please enter your full name (at least 2 characters).");
            valid = false;
        } else {
            setFieldError("name", "");
        }
    
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            setFieldError("email", "Please enter a valid email address.");
            valid = false;
        } else {
            setFieldError("email", "");
        }
    
        const phonePattern = /^[0-9+\-\s()]{7,20}$/;
        if (!phonePattern.test(phone)) {
            setFieldError("phone", "Please enter a valid telephone number.");
            valid = false;
        } else {
            setFieldError("phone", "");
        }
    
        if (!/^\d{4}-\d{2}-\d{2}$/.test(resDate)) {
            setFieldError("date", "Please select a valid reservation date.");
            valid = false;
        } else {
            setFieldError("date", "");
        }
    
        if (!Number.isInteger(guests) || guests < 1 || guests > 30) {
            setFieldError("guests", "Number of guests must be between 1 and 30.");
            valid = false;
        } else {
            setFieldError("guests", "");
        }
    
        return valid;
        }
    
        if (form) {
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            statusBox.textContent = "";
            statusBox.className = "form-status";
    
            if (!validateForm()) {
            statusBox.textContent = "Please correct the highlighted fields before submitting.";
            statusBox.classList.add("error");
            return;
            }
    
            submitBtn.disabled = true;
            submitBtn.textContent = "Submitting...";
    
            try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: "POST",
                body: formData
            });
    
            const data = await response.json().catch(() => null);
    
            if (response.ok && data && data.status === "success") {
                statusBox.textContent = data.message || "Reservation saved successfully.";
                statusBox.classList.add("success");
                form.reset();
            } else {
                statusBox.textContent = (data && data.message) || "Unable to submit reservation.";
                statusBox.classList.add("error");
            }
            } catch (err) {
            statusBox.textContent = "Network or server error while sending reservation.";
            statusBox.classList.add("error");
            } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Submit Reservation";
            }
        });
        }
    });