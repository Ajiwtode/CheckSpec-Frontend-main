export const closeModal = (modalId: string) => {
    const modalEl = document.getElementById(modalId);

    if (!modalEl) return;

    const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);

    // Add one-time listener to guarantee cleanup
    const cleanup = () => {
        console.log('Bootstrap hidden.bs.modal triggered');

        // Cleanup just in case
        document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('padding-right');

        modalEl.removeEventListener('hidden.bs.modal', cleanup);
    };

    modalEl.addEventListener('hidden.bs.modal', cleanup);

    // Close the modal properly
    modalInstance.hide();
};