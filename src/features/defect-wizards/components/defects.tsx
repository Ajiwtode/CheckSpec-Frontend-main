import styles from "../../../assets/styles/card.module.scss"
import uploadimg from '../../../assets/images/upload-img.png'

export const DefectWizards = () => {
  return (
    <>
    <div className="Defects">
      <div className="page-head border-bottom pb-3 d-flex justify-content-between align-items-center gap-3 flex-wrap">
        <div className="">
          <p className="page-title">Defects Wizard</p>
          <p className="page-subtitle">Showing a list of  defects Wizard</p>
        </div>
        <div className="d-flex gap-3">
          <div className="input-group search overflow-hidden">
            <input
              type="text"
              className="form-control border-0 p-0"
              placeholder="Search"
              aria-label="Search"
            />
            <span className="input-group-text bg-transparent border-0 p-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="15" height="15">
                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </span>
          </div>
          <button className="btn btn-primary gap-2 d-flex align-items-center text-nowrap" data-bs-toggle="modal"
                    data-bs-target="#uploadImgModal">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" strokeWidth="2" width="16" height="16">
              <path fill-rule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clip-rule="evenodd" />
            </svg>
            <span className='btn-text'>Add Defect</span>
          </button>
        </div>
      </div>

      <div className="row">
        <div className="mb-4 col-sm-4 col-lg-3 col-xxl-2">
          <div className={`${styles.customCard}`}>
            <div className="d-flex flex-column flex-grow-1">
              <img src="https://media.istockphoto.com/id/157376761/photo/close-up-of-drain-pipe-leaking-water.jpg?s=612x612&w=0&k=20&c=QD8uZtE5FPU-jyKNeNa0CvQmMM9GsqLV3YKFJGsY0nI=" className={`${styles.cardImgTop}`} alt="..."/>
              <div className={`${styles.cardBody}`} >
                <p className={`${styles.cardTitle}`}>Windows installation and 
                  pre cladding</p>
                <p className={`${styles.cardText}`}>
                  <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                  Harmionie Smith</p>
                <p className={`${styles.cardText}`}>
                  <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  20/08/2025</p>
              </div>
            </div>
            <div className={`d-flex justify-content-end ${styles.cardFooter}`}>
              <a href="#"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.3859 6.04755L13.3114 1.97298C12.9752 1.63678 12.6341 1.46631 12.2978 1.46631C11.8361 1.46631 11.2969 1.81752 11.2969 2.80734V4.19454C8.33657 4.32356 5.57205 5.53761 3.46352 7.64604C1.23026 9.87913 0.000246119 12.8483 2.55937e-08 16.0065C-3.44424e-05 16.1171 0.0347465 16.225 0.0994171 16.3148C0.164088 16.4046 0.25537 16.4718 0.360337 16.5068C0.465303 16.5419 0.578633 16.543 0.684278 16.51C0.789922 16.4771 0.882525 16.4118 0.948973 16.3233C3.43863 13.0093 7.18703 11.0508 11.2969 10.8961V12.2619C11.2969 13.2517 11.8361 13.6029 12.2978 13.603H12.2978C12.6341 13.603 12.9752 13.4325 13.3114 13.0963L17.3859 9.0217C17.7819 8.62577 18 8.09766 18 7.53466C18 6.97164 17.7819 6.44352 17.3859 6.04755ZM16.6402 8.27593L12.5656 12.3506C12.4874 12.4287 12.4227 12.4781 12.375 12.5081C12.3624 12.4531 12.3516 12.3724 12.3516 12.2619V10.3589C12.3516 10.0677 12.1154 9.83156 11.8242 9.83156C9.48115 9.83156 7.24222 10.3684 5.16973 11.4271C3.68191 12.1871 2.32186 13.2103 1.17011 14.4287C1.9363 9.23623 6.42231 5.23777 11.8242 5.23777C12.1154 5.23777 12.3516 5.00166 12.3516 4.71042V2.80734C12.3516 2.69685 12.3624 2.61616 12.3749 2.56125C12.4227 2.59124 12.4874 2.6406 12.5656 2.71875L16.6402 6.79336C16.837 6.99013 16.9453 7.25338 16.9453 7.53466C16.9453 7.81591 16.837 8.07916 16.6402 8.27593Z" fill="#565C66"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mb-4 col-sm-4 col-lg-3 col-xxl-2">
          <div className={`${styles.customCard}`}>
            <div className="d-flex flex-column flex-grow-1">
              <img src="https://media.istockphoto.com/id/157376761/photo/close-up-of-drain-pipe-leaking-water.jpg?s=612x612&w=0&k=20&c=QD8uZtE5FPU-jyKNeNa0CvQmMM9GsqLV3YKFJGsY0nI=" className={`${styles.cardImgTop}`} alt="..."/>
              <div className={`${styles.cardBody}`} >
                <p className={`${styles.cardTitle}`}>Windows installation and 
                  pre cladding</p>
                <p className={`${styles.cardText}`}>
                  <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                  Harmionie Smith</p>
                <p className={`${styles.cardText}`}>
                  <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  20/08/2025</p>
              </div>
            </div>
            <div className={`d-flex justify-content-end ${styles.cardFooter}`}>
              <a href="#"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.3859 6.04755L13.3114 1.97298C12.9752 1.63678 12.6341 1.46631 12.2978 1.46631C11.8361 1.46631 11.2969 1.81752 11.2969 2.80734V4.19454C8.33657 4.32356 5.57205 5.53761 3.46352 7.64604C1.23026 9.87913 0.000246119 12.8483 2.55937e-08 16.0065C-3.44424e-05 16.1171 0.0347465 16.225 0.0994171 16.3148C0.164088 16.4046 0.25537 16.4718 0.360337 16.5068C0.465303 16.5419 0.578633 16.543 0.684278 16.51C0.789922 16.4771 0.882525 16.4118 0.948973 16.3233C3.43863 13.0093 7.18703 11.0508 11.2969 10.8961V12.2619C11.2969 13.2517 11.8361 13.6029 12.2978 13.603H12.2978C12.6341 13.603 12.9752 13.4325 13.3114 13.0963L17.3859 9.0217C17.7819 8.62577 18 8.09766 18 7.53466C18 6.97164 17.7819 6.44352 17.3859 6.04755ZM16.6402 8.27593L12.5656 12.3506C12.4874 12.4287 12.4227 12.4781 12.375 12.5081C12.3624 12.4531 12.3516 12.3724 12.3516 12.2619V10.3589C12.3516 10.0677 12.1154 9.83156 11.8242 9.83156C9.48115 9.83156 7.24222 10.3684 5.16973 11.4271C3.68191 12.1871 2.32186 13.2103 1.17011 14.4287C1.9363 9.23623 6.42231 5.23777 11.8242 5.23777C12.1154 5.23777 12.3516 5.00166 12.3516 4.71042V2.80734C12.3516 2.69685 12.3624 2.61616 12.3749 2.56125C12.4227 2.59124 12.4874 2.6406 12.5656 2.71875L16.6402 6.79336C16.837 6.99013 16.9453 7.25338 16.9453 7.53466C16.9453 7.81591 16.837 8.07916 16.6402 8.27593Z" fill="#565C66"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mb-4 col-sm-4 col-lg-3 col-xxl-2">
          <div className={`${styles.customCard}`}>
            <div className="d-flex flex-column flex-grow-1">
              <img src="https://media.istockphoto.com/id/157376761/photo/close-up-of-drain-pipe-leaking-water.jpg?s=612x612&w=0&k=20&c=QD8uZtE5FPU-jyKNeNa0CvQmMM9GsqLV3YKFJGsY0nI=" className={`${styles.cardImgTop}`} alt="..."/>
              <div className={`${styles.cardBody}`} >
                <p className={`${styles.cardTitle}`}>Windows installation and 
                  pre cladding</p>
                <p className={`${styles.cardText}`}>
                  <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                  Harmionie Smith</p>
                <p className={`${styles.cardText}`}>
                  <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                  </svg>
                  20/08/2025</p>
              </div>
            </div>
            <div className={`d-flex justify-content-end ${styles.cardFooter}`}>
              <a href="#"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.3859 6.04755L13.3114 1.97298C12.9752 1.63678 12.6341 1.46631 12.2978 1.46631C11.8361 1.46631 11.2969 1.81752 11.2969 2.80734V4.19454C8.33657 4.32356 5.57205 5.53761 3.46352 7.64604C1.23026 9.87913 0.000246119 12.8483 2.55937e-08 16.0065C-3.44424e-05 16.1171 0.0347465 16.225 0.0994171 16.3148C0.164088 16.4046 0.25537 16.4718 0.360337 16.5068C0.465303 16.5419 0.578633 16.543 0.684278 16.51C0.789922 16.4771 0.882525 16.4118 0.948973 16.3233C3.43863 13.0093 7.18703 11.0508 11.2969 10.8961V12.2619C11.2969 13.2517 11.8361 13.6029 12.2978 13.603H12.2978C12.6341 13.603 12.9752 13.4325 13.3114 13.0963L17.3859 9.0217C17.7819 8.62577 18 8.09766 18 7.53466C18 6.97164 17.7819 6.44352 17.3859 6.04755ZM16.6402 8.27593L12.5656 12.3506C12.4874 12.4287 12.4227 12.4781 12.375 12.5081C12.3624 12.4531 12.3516 12.3724 12.3516 12.2619V10.3589C12.3516 10.0677 12.1154 9.83156 11.8242 9.83156C9.48115 9.83156 7.24222 10.3684 5.16973 11.4271C3.68191 12.1871 2.32186 13.2103 1.17011 14.4287C1.9363 9.23623 6.42231 5.23777 11.8242 5.23777C12.1154 5.23777 12.3516 5.00166 12.3516 4.71042V2.80734C12.3516 2.69685 12.3624 2.61616 12.3749 2.56125C12.4227 2.59124 12.4874 2.6406 12.5656 2.71875L16.6402 6.79336C16.837 6.99013 16.9453 7.25338 16.9453 7.53466C16.9453 7.81591 16.837 8.07916 16.6402 8.27593Z" fill="#565C66"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>


    {/* Upload Images Modal */}
      <div
        className="modal fade"
        id="uploadImgModal"
        tabIndex={-1}
        aria-labelledby="uploadImgLabel"
        aria-hidden="true"
        data-bs-backdrop="true"
      >
        <div className="modal-dialog modal-dialog-centered uploadImg-modal">
          <div className='modal-content'>
            <div className='modal-header'>
              <button
                type='button'
                className='btn-close'
                data-bs-dismiss='modal'
                aria-label='Close'
                data-bs-backdrop="true"
              ></button>
            </div>
            <div className='modal-body'>
              <div className='delete-img d-flex p-0 mx-auto'>
                <img src={uploadimg} alt="" style={{width: '110px'}} />
              </div>
              <h5 className="boldtext text-center"> Upload Images</h5>
              <div className='text-center'>
                <p className='m-0'>
                  Supported Formats: JPG, PNG <br /> Min. 250kb | Max. 10MB
                </p>
              </div>
            </div>
            <div className='modal-footer d-flex align-items-center justify-content-center gap-3 btn-block mb-3'>
              <button
                type='button'
                className='btn btn-primary' data-bs-toggle="modal" data-bs-target="#photoDescriptionModal" data-bs-backdrop="true"
              >
                Select
              </button>
            </div>
          </div>
        </div>
      </div>


    {/* Photo Description Modal */}
      <div
        className="modal fade"
        id="photoDescriptionModal"
        tabIndex={-1}
        aria-labelledby="photoDescriptionLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered photoDescription-modal">
          <div className="modal-content">
            <div className="modal-header border-bottom pb-3 align-items-start">
              <div className="">
                <h4 className="modal-title fs-5" id="exampleModalLabel">Photo Description</h4>
                <p className="modal-subtitle">Please give a brief description to help identify specific areas in the photos</p>
              </div>
              <button type="button" className="btn-close" aria-label="Close" data-bs-backdrop="true"></button>
            </div>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="photo-description-card p-3 border-blk">
                    <div className="d-flex gap-3 mb-3">
                      <div className="photo position-relative">
                      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr2KC7QXFY0tiSUrtRcluKHWODr6tBQdB5Ag&s" alt="photo" />
                      <button type="button" className="btn-close position-absolute" aria-label="Close" data-bs-backdrop="true"></button>
                      </div>
                      <div className="photo-name">
                        <p className="file-name">kitchenfloor.jpg</p>
                        <p className="file-size">3.3MB</p>
                      </div>
                    </div>
                    <textarea className="form-control" placeholder="Area description here..." id="floatingTextarea"></textarea>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="photo-description-card p-3 border-blk">
                    <div className="d-flex gap-3 mb-3">
                      <div className="photo position-relative">
                      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr2KC7QXFY0tiSUrtRcluKHWODr6tBQdB5Ag&s" alt="photo" />
                      <button type="button" className="btn-close position-absolute" data-bs-dismiss="modal" aria-label="Close" data-bs-backdrop="true"></button>
                      </div>
                      <div className="photo-name">
                        <p className="file-name">kitchenfloor.jpg</p>
                        <p className="file-size">3.3MB</p>
                      </div>
                    </div>
                    <textarea className="form-control" placeholder="Area description here..." id="floatingTextarea"></textarea>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer d-flex align-items-center justify-content-between gap-3 btn-block mb-3">
              <button className="btn gap-2 d-flex align-items-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" strokeWidth="2" width="16" height="16">
                  <path fill-rule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clip-rule="evenodd" />
                </svg>
                Add More
              </button>
              <div className="d-flex gap-3">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                  
                  
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                >
                  Analyze
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
