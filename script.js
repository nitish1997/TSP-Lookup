const form = document.getElementById('lookup-form');
const mobileNumberInput = document.getElementById('mobile-number');
const resultContainer = document.getElementById('result-container');
const resultDiv = document.getElementById('result');
const lookupButton = document.querySelector('.lookup-button');
const buttonText = document.querySelector('.button-text');
const buttonLoader = document.querySelector('.button-loader');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const number = mobileNumberInput.value.trim();

    if (!/^\d{10}$/.test(number)) {
        showResult('Please enter a valid 10-digit number.', 'error');
        return;
    }

    setLoading(true);

    try {
        const response = await fetch('/api/lookup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ number })
        });

        const data = await response.json();

        if (data.error) {
            showResult(data.error.info || 'An unknown error occurred.', 'error');
        } else if (data.valid && data.carrier) {
            const resultHtml = `
                <p><span class="label">Provider:</span> <span class="value">${data.carrier}</span></p>
                <p><span class="label">Location:</span> <span class="value">${data.location}</span></p>
                <p><span class="label">Number Type:</span> <span class="value">${data.line_type}</span></p>
            `;
            showResult(resultHtml);
        } else {
            showResult('Could not retrieve information for this number.', 'error');
        }
    } catch (error) {
        showResult('An error occurred while connecting to the server.', 'error');
    } finally {
        setLoading(false);
    }
});

function setLoading(isLoading) {
    if (isLoading) {
        buttonText.style.display = 'none';
        buttonLoader.style.display = 'block';
        lookupButton.disabled = true;
    } else {
        buttonText.style.display = 'block';
        buttonLoader.style.display = 'none';
        lookupButton.disabled = false;
    }
}

function showResult(message, type = 'success') {
    resultContainer.style.display = 'block';
    if (type === 'error') {
        resultDiv.innerHTML = `<p class="error">${message}</p>`;
    } else {
        resultDiv.innerHTML = message;
    }
}
