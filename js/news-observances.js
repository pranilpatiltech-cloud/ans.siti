const observanceGrid = document.querySelector('.observance-grid');
const observanceDialog = document.getElementById('observance-dialog');

if (observanceGrid && typeof observanceDialog?.showModal === 'function') {
    const dialogTitle = document.getElementById('observance-dialog-title');
    const dialogDate = observanceDialog.querySelector('time');
    const dialogCaption = observanceDialog.querySelector('.observance-dialog-caption');
    const dialogImage = document.createElement('img');
    dialogImage.className = 'observance-dialog-image';
    observanceDialog.querySelector('.observance-dialog-content').prepend(dialogImage);

    observanceGrid.querySelectorAll('.observance-link').forEach(link => {
        link.setAttribute('aria-haspopup', 'dialog');
    });

    observanceGrid.addEventListener('click', event => {
        const link = event.target.closest('.observance-link');
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }

        event.preventDefault();

        const preview = link.querySelector('img');
        const card = link.closest('.observance-card');
        const date = card.querySelector('time');
        const caption = card.querySelector('.observance-caption');

        dialogImage.src = link.href;
        dialogImage.alt = preview.alt;
        dialogImage.width = Number(preview.getAttribute('width'));
        dialogImage.height = Number(preview.getAttribute('height'));
        dialogDate.dateTime = date.dateTime;
        dialogDate.textContent = date.textContent;
        dialogTitle.textContent = card.querySelector('h3').textContent;
        dialogCaption.replaceChildren(caption.content.cloneNode(true));
        observanceDialog.showModal();
    });
}
