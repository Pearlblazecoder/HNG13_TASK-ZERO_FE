
function updateTime() {
    const timeElement = document.getElementById('current-time');
    const now = Date.now();
    
    timeElement.classList.add('time-updating');
    timeElement.textContent = now + ' ms';

    setTimeout(() => {
        timeElement.classList.remove('time-updating');
    }, 500);
}

function initProfileCard() {
    updateTime();
    setInterval(updateTime, 5000);

    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                this.click();
            }
        });
    });

    const profileCard = document.querySelector('.profile-card');
    
    profileCard.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.activeElement.blur();
        }
    });

    console.log('Profile card component initialized successfully');
    
    const requiredTestIds = [
        'test-profile-card',
        'test-user-name',
        'test-user-bio',
        'test-user-time',
        'test-user-avatar',
        'test-user-social-links',
        'test-user-hobbies',
        'test-user-dislikes'
    ];
    
    requiredTestIds.forEach(testId => {
        const element = document.querySelector(`[data-testid="${testId}"]`);
        if (element) {
            console.log(`✓ Found element with data-testid: ${testId}`);
        } else {
            console.warn(`⚠ Missing element with data-testid: ${testId}`);
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProfileCard);
} else {
    initProfileCard();
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { updateTime, initProfileCard };
}