document.addEventListener('DOMContentLoaded', () => {

    const pulseBtn = document.getElementById('pulse-btn');
    const pulse = document.getElementById('pulse');
    const timeDisplay = document.getElementById('time-display');
    const distanceDisplay = document.getElementById('distance-display');

    pulseBtn.addEventListener('click', () => {
        if (pulse.classList.contains('pulse-animation')) return;
        
        const randomDistance = Math.floor(Math.random() * 150) + 10; 
        const speed = 0.0343;
        const durationMicroseconds = (randomDistance * 2) / speed;
        
        const animationDuration = 2; 

        pulse.style.animationDuration = `${animationDuration}s`;
        pulse.classList.add('pulse-animation');
        
        timeDisplay.innerText = 'Calculando...';
        distanceDisplay.innerText = '...';

        setTimeout(() => {
            timeDisplay.innerText = `${Math.round(durationMicroseconds)} µs`;
            distanceDisplay.innerText = `${randomDistance} cm`;
        }, animationDuration * 1000 * 0.5); 

        pulse.addEventListener('animationend', () => {
            pulse.classList.remove('pulse-animation');
        }, { once: true });
    });
    
    const slider = document.getElementById('distance-slider');
    const sliderValue = document.getElementById('slider-value');
    const alarmLed = document.getElementById('alarm-led');
    const ledText = document.getElementById('led-text');
    const ctx = document.getElementById('distanceChart').getContext('2d');
    
    const chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Distancia'],
            datasets: [{
                label: 'Distancia (cm)',
                data: [100],
                backgroundColor: ['#0891b2'],
                borderColor: ['#06b6d4'],
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    beginAtZero: true,
                    max: 200
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    slider.addEventListener('input', (e) => {
        const distance = parseInt(e.target.value);
        sliderValue.innerText = distance;
        
        chart.data.datasets[0].data[0] = distance;
        chart.update();

        if (distance < 20) {
            alarmLed.classList.remove('bg-gray-300');
            alarmLed.classList.add('bg-red-500');
            ledText.innerText = '¡ALERTA!';
        } else {
            alarmLed.classList.remove('bg-red-500');
            alarmLed.classList.add('bg-gray-300');
            ledText.innerText = 'SEGURO';
        }
    });

    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('active', 'border-cyan-600', 'text-cyan-600');
                b.classList.add('text-gray-500');
            });
            btn.classList.add('active', 'border-cyan-600', 'text-cyan-600');
            btn.classList.remove('text-gray-500');
            
            const targetId = btn.dataset.target;
            tabContents.forEach(content => {
                if (content.id === targetId) {
                    content.classList.remove('hidden');
                } else {
                    content.classList.add('hidden');
                }
            });
        });
    });

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 80) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-cyan-600', 'border-cyan-600');
            link.classList.add('text-gray-600', 'border-transparent');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('text-cyan-600', 'border-cyan-600');
                link.classList.remove('text-gray-600', 'border-transparent');
            }
        });
    });
});