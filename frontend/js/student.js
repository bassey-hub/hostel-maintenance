document.getElementById('requestForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const submitBtn = this.querySelector('button');
    const messageDiv = document.getElementById('message');
    
    submitBtn.disabled = true;
    submitBtn.textContent = "Processing...";

    const data = {
        student_name: document.getElementById('studentName').value,
        hall: document.getElementById('hall').value,
        room_number: document.getElementById('roomNumber').value,
        issue_category: document.getElementById('issueCategory').value,
        priority: document.getElementById('priority').value,
        description: document.getElementById('description').value
    };

    try {
        const response = await fetch('/api/requests', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            messageDiv.style.color = "var(--status-resolved)";
            messageDiv.textContent = "Request Submitted Successfully!";
            document.getElementById('requestForm').reset();
        } else {
            throw new Error("Submission failed");
        }
    } catch (error) {
        messageDiv.style.color = "var(--status-pending)";
        messageDiv.textContent = "Error submitting request. Server might be down.";
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Request";
        setTimeout(() => messageDiv.textContent = "", 5000);
    }
});