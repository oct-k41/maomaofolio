
document.addEventListener('DOMContentLoaded', () => {
   
    const workItems = document.querySelectorAll('.work-card');

    workItems.forEach(item => {
        item.addEventListener('click', (e) => {
          
            const projectAlt = item.querySelector('img').alt;
            console.log(`${projectAlt} の詳細へ`);
        });
    });
});