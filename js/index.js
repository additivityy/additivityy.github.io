document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    // Activate tab
    document.querySelectorAll('.tab').forEach(btn => btn.classList.remove('active'));
    tab.classList.add('active');

    // Show relevant content
    const company = tab.getAttribute('data-company');
    document.querySelectorAll('.content').forEach(c => c.classList.remove('active'));
    document.getElementById(company).classList.add('active');
  });
});
