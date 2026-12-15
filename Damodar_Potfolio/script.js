$(document).ready(function () {
    // 1. Set current date automatically on Bio-data page
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
    $('#current-date').text(formattedDate);

    // 2. Dark Mode Toggle with localStorage persistence
    if (localStorage.getItem('theme') === 'dark') {
        $('body').addClass('dark-mode');
        $('#theme-toggle').text('Light Mode');
    }

    $('#theme-toggle').click(function () {
        $('body').toggleClass('dark-mode');
        const isDark = $('body').hasClass('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        $(this).text(isDark ? 'Light Mode' : 'Dark Mode');
    });

    // 3. Interactive Skill Filter on Resume page (jQuery)
    $('.filter-btn').click(function () {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        const category = $(this).data('filter');
        if (category === 'all') {
            $('.skill-item').fadeIn(200);
        } else {
            $('.skill-item').hide();
            $(`.skill-item[data-category="${category}"]`).fadeIn(200);
        }
    });
});
