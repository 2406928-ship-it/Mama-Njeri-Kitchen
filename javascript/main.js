    document.addEventListener("DOMContentLoaded", () => {
        const navToggle = document.getElementById("navToggle");
        const navLinks = document.getElementById("navLinks");
        const form = document.getElementById("reservationForm");
        const statusBox = document.getElementById("formStatus");
        const submitBtn = document.getElementById("submitBtn");
        const dateInput = document.getElementById("reservation_date");
    
        if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });
    
        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
            });
        });
        }
    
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
    
        const fullName = document.getElementById("full_name")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim() || "";
        const phone = document.getElementById("phone")?.value.trim() || "";
        const guests = Number(document.getElementById("guests")?.value || 0);
        const resDate = document.getElementById("reservation_date")?.value.trim() || "";
        const resTime = document.getElementById("reservation_time")?.value.trim() || "";
    
        if (fullName.length < 2) {
            setFieldError("full_name", "Please enter your full name (at least 2 characters).");
            valid = false;
        } else {
            setFieldError("full_name", "");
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
            setFieldError("phone", "Please enter a valid phone number.");
            valid = false;
        } else {
            setFieldError("phone", "");
        }
    
        if (!Number.isInteger(guests) || guests < 1 || guests > 30) {
            setFieldError("guests", "Guests must be between 1 and 30.");
            valid = false;
        } else {
            setFieldError("guests", "");
        }
    
        if (!/^\d{4}-\d{2}-\d{2}$/.test(resDate)) {
            setFieldError("reservation_date", "Please choose a reservation date.");
            valid = false;
        } else {
            setFieldError("reservation_date", "");
        }
    
        if (!/^\d{2}:\d{2}(:\d{2})?$/.test(resTime)) {
            setFieldError("reservation_time", "Please choose a reservation time.");
            valid = false;
        } else {
            setFieldError("reservation_time", "");
        }
    
        return valid;
        }
    
        if (form) {
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            statusBox.textContent = "";
            statusBox.className = "form-status";
    
            if (!validateForm()) {
            statusBox.textContent = "Please fix the highlighted fields before submitting.";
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
                statusBox.textContent = (data && data.message) || "Unable to complete reservation.";
                statusBox.classList.add("error");
            }
            } catch (err) {
            statusBox.textContent = "Network or server error while sending reservation.";
            statusBox.classList.add("error");
            } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Confirm Reservation";
            }
        });
        }
    });