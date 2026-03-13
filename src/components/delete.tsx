// DeleteModal.tsx
import React from 'react';

type DeleteModalProps = {
    onDelete: () => void;
    modalId?: string;
    title?: string;
    description?: string;
};

const DeleteModal: React.FC<DeleteModalProps> = ({
    onDelete,
    modalId = 'deleteModal',
    title = 'Do you really want to delete this record?',
    description = 'This process cannot be undone.',
}) => {
    return (
        <div
            className='modal fade'
            id={modalId}
            tabIndex={-1}
            aria-labelledby='deleteLabel'
            aria-hidden='true'
        >
            <div className='modal-dialog modal-dialog-centered delete-modal'>
                <div className='modal-content'>
                    <div className='modal-header'>
                        <button
                            type='button'
                            className='btn-close'
                            data-bs-dismiss='modal'
                            aria-label='Close'
                        ></button>
                    </div>
                    <div className='modal-body'>
                        <div className='delete-img mx-auto'>
                            {/* SVG Icon */}
                            <svg
                                width='42'
                                height='42'
                                xmlns='http://www.w3.org/2000/svg'
                                fill='none'
                                viewBox='0 0 24 24'
                                strokeWidth='1.5'
                                stroke='#565C66'
                            >
                                <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'
                                />
                            </svg>
                        </div>
                        <div className='text-center'>
                            <p className='m-0'>
                                {title}
                                <br />
                                {description}
                            </p>
                        </div>
                    </div>
                    <div className='modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3'>
                        <button
                            type='button'
                            className='btn btn-secondary'
                            data-bs-dismiss='modal'
                        >
                            Cancel
                        </button>
                        <button
                            type='button'
                            className='btn btn-primary'
                            onClick={onDelete}
                            data-bs-dismiss='modal' // Optional: close modal on delete
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeleteModal;
