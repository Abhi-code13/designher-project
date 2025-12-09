

// counter


document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; 

    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const start = parseFloat(counter.getAttribute('data-start')) || 0;
        const suffix = counter.getAttribute('data-suffix') || '';
        const decimals = (target % 1 !== 0 || start % 1 !== 0) ? 1 : 0;
        
        let current = start;

        const increment = (target - start) / speed;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = current.toFixed(decimals) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target.toFixed(decimals) + suffix;
            }
        };

        updateCounter();
    });
});

