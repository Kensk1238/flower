onload = () => {
    let musicStarted = false; // Flag to ensure music plays only once
    document.body.addEventListener('click', (e) => {
        // Tạo ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = `${e.clientX - 10}px`;
        ripple.style.top = `${e.clientY - 10}px`;
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);

        // Phát nhạc nếu chưa phát
        if (!musicStarted) {
            const audio = document.getElementById('background-music');
            audio.play();
            musicStarted = true;
        }

        // Kích hoạt animation
        document.body.classList.remove("not-loaded");
        console.log("Animation started: not-loaded removed");

        // Phát hiện khi animation hoa kết thúc (sử dụng animationend trên một phần tử hoa chính)
        const flowerElement = document.querySelector('.flower'); // Giả sử .flower là phần tử chính
        if (flowerElement) {
            flowerElement.addEventListener('animationend', () => {
                console.log("Animation ended: showing completion text");
                document.querySelector('.completion-text').style.opacity = '1';
            });
        }

        // Dự phòng: Hiển thị text sau 5 giây nếu animationend không kích hoạt
        setTimeout(() => {
            console.log("Fallback: showing completion text after 5s");
            document.querySelector('.completion-text').style.opacity = '1';
        }, 5000);
    });
};