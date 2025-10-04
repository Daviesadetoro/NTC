// Update current time every second
function updateCurrentTime() {
    const now = new Date();
    
    // Convert to Nigeria time (WAT = UTC+1)
    const nigeriaTime = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Lagos' }));
    
    // Format time
    const timeString = nigeriaTime.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
    });
    
    // Format date
    const dateString = nigeriaTime.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    document.getElementById('currentTime').textContent = timeString;
    document.getElementById('currentDate').textContent = dateString;
}

// Calculate future time
function calculateTime() {
    const hoursToAdd = parseInt(document.getElementById('hoursInput').value) || 0;
    const minutesToAdd = parseInt(document.getElementById('minutesInput').value) || 0;
    
    if (hoursToAdd === 0 && minutesToAdd === 0) {
        alert('Please enter hours or minutes to add');
        return;
    }
    
    const now = new Date();
    const nigeriaTime = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Lagos' }));
    
    // Add hours and minutes
    nigeriaTime.setHours(nigeriaTime.getHours() + hoursToAdd);
    nigeriaTime.setMinutes(nigeriaTime.getMinutes() + minutesToAdd);
    
    // Format result
    const resultTimeString = nigeriaTime.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
    });
    
    const resultDateString = nigeriaTime.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Create label text
    let labelText = 'Time After Adding ';
    if (hoursToAdd > 0) {
        labelText += hoursToAdd + ' hour' + (hoursToAdd !== 1 ? 's' : '');
    }
    if (hoursToAdd > 0 && minutesToAdd > 0) {
        labelText += ' and ';
    }
    if (minutesToAdd > 0) {
        labelText += minutesToAdd + ' minute' + (minutesToAdd !== 1 ? 's' : '');
    }
    
    // Display result
    document.getElementById('resultLabel').textContent = labelText;
    document.getElementById('resultTime').textContent = resultTimeString;
    document.getElementById('resultDate').textContent = resultDateString;
    document.getElementById('resultDisplay').style.display = 'block';
}

// Reset inputs and hide result
function resetInputs() {
    document.getElementById('hoursInput').value = '';
    document.getElementById('minutesInput').value = '';
    document.getElementById('resultDisplay').style.display = 'none';
}

// Initialize
updateCurrentTime();
setInterval(updateCurrentTime, 1000);

// Allow Enter key to calculate
document.getElementById('hoursInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') calculateTime();
});

document.getElementById('minutesInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') calculateTime();
});
