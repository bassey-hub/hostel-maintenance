document.addEventListener('DOMContentLoaded', initDashboard);

function initDashboard() {
    loadStats();
    loadRequests();
}

async function loadStats() {
    try {
        const res = await fetch('/api/stats');
        const data = await res.json();
        
        document.getElementById('totalRequests').textContent = data.total;
        document.getElementById('pendingRequests').textContent = data.pending;
        document.getElementById('progressRequests').textContent = data.in_progress;
        document.getElementById('resolvedRequests').textContent = data.resolved;
        document.getElementById('highPriority').textContent = data.high_priority_active;
    } catch (e) { console.error("Stats Error:", e); }
}

async function loadRequests() {
    const tbody = document.querySelector('#requestsTable tbody');
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">Loading...</td></tr>';

    try {
        const res = await fetch('/api/requests');
        const requests = await res.json();
        
        tbody.innerHTML = '';
        
        if(requests.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">No requests found.</td></tr>';
            return;
        }

        requests.forEach(req => {
            const row = `
                <tr>
                    <td>#${req.id}</td>
                    <td>
                        <strong>${req.hall}</strong><br>
                        <small>Rm: ${req.room_number}</small>
                    </td>
                    <td>${req.issue_category}</td>
                    <td>${req.description}</td>
                    <td><span class="badge prio-${req.priority}">${req.priority}</span></td>
                    <td><span class="badge status-${req.status.replace(' ', '.')}">${req.status}</span></td>
                    <td>
                        <select onchange="updateStatus(${req.id}, this.value)" style="padding: 5px;">
                            <option disabled selected>Update Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:red;">Connection Error</td></tr>';
    }
}

async function updateStatus(id, newStatus) {
    if(!confirm(`Update Request #${id} to ${newStatus}?`)) return initDashboard();

    try {
        const res = await fetch(`/api/requests/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        
        if(res.ok) initDashboard();
    } catch(e) { alert("Update failed"); }
}