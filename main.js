/* 
const envelope = document.querySelector('.envelope');


envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');          
 
    document.body.classList.remove('container'); 
});
 */
 
 
// Select the envelope and audio elements
const envelope = document.querySelector('.envelope');
const music = document.getElementById('bgMusic');

envelope.addEventListener('click', () => {
    // Toggle envelope open/close
    envelope.classList.toggle('open');

    // Start flower animations by removing paused container class
    document.body.classList.remove('container');

    // Play music if paused
    if (music.paused) {
        music.play().catch(err => {
            console.log('Autoplay prevented:', err);
        });
    } else {
        // Optional: pause music if envelope is clicked again
        music.pause();
    }
});
