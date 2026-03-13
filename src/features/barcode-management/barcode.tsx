import ai from "../../assets/images/ai-icon.svg";
export const BarcodeManagement = () => {
  return (
    <>
      <div className="scans">
        <div className="page-head border-bottom pb-3 d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <div className="">
            <p className="page-title">Scans</p>
            <p className="page-subtitle">Showing a list of scans</p>
          </div>
          <div className="d-flex gap-3">
            <div
              className="input-group search overflow-hidden"
              id="menu-search-scan"
            >
              <input
                type="text"
                className="form-control border-0 p-0"
                placeholder="Search"
                aria-label="Search"
              />
              <span className="input-group-text bg-transparent border-0 p-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  width="15"
                  height="15"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </span>
            </div>
            <button
              className="btn btn-primary gap-2 d-flex align-items-center text-nowrap"
              id="menu-search-scan"
              data-bs-toggle="modal"
              data-bs-target="#uploadImgModal"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                strokeWidth="2"
                width="16"
                height="16"
              >
                <path
                  fill-rule="evenodd"
                  d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
                  clip-rule="evenodd"
                />
              </svg>
              <span className="btn-text">Scan</span>
            </button>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 col-xl-4">
            <div
              className="scan-card d-flex border-blk p-3 justify-content-between"
              data-bs-toggle="modal"
              data-bs-target="#scanProductModal"
            >
              <div className="d-flex flex-wrap gap-3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9jEGfp_OlPM_ZQxnPQB7bAqDoHS1UAYcP1g&s"
                  alt=""
                />
                <div className="scan-details">
                  <p className="scan-code mb-1 d-flex align-items-center gap-2">
                    {" "}
                    <span className="barcode-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        version="1.1"
                        width="16"
                        height="16"
                        x="0"
                        y="0"
                        viewBox="0 0 511.626 511.627"
                      >
                        <g>
                          <path
                            d="M134.761 54.816h17.699v401.707h-17.699zM98.786 54.816h8.848v401.707h-8.848zM197.568 54.816h8.852v401.707h-8.852zM179.581 54.816h8.852v401.707h-8.852zM26.84 54.816h9.136v401.707H26.84zM53.959 54.816h8.851v401.707h-8.851zM0 54.816h17.987V456.81H0zM215.557 54.816h8.852v401.707h-8.852zM394.856 54.816h17.986v401.707h-17.986zM439.966 54.816h26.837v401.707h-26.837zM475.653 54.816h9.134v401.707h-9.134zM493.64 54.816h17.986V456.81H493.64zM332.045 54.816h17.987v401.707h-17.987zM368.019 54.816h17.987v401.707h-17.987zM296.072 54.816h17.986v401.707h-17.986zM251.243 54.816h17.989v401.707h-17.989z"
                            fill="#000000"
                            opacity="1"
                            data-original="#000000"
                          ></path>
                        </g>
                      </svg>
                    </span>
                    3 163372682834
                  </p>
                  <p className="product-name">Ceresit</p>
                  <p className="product-detail">Cermaic glue mixture</p>
                  <p className="d-flex status align-items-center gap-2 flex-wrap">
                    <span className="success gap-1 d-flex align-items-center">
                      <svg
                        width="14"
                        height="15"
                        viewBox="0 0 14 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="7" cy="7.5" r="7" fill="white" />
                        <path
                          d="M4 7.5L6.08333 9.58333L9.83333 5"
                          stroke="#A2B81C"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                      Compliant
                    </span>
                    <span className="gap-1 hour d-flex align-items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        />
                      </svg>
                      1 hour ago
                    </span>
                  </p>
                </div>
              </div>
              <div className="d-flex gap-1 align-items-start">
                <button className="btn p-1 ">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    width="16"
                    height="16"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                </button>
                <button className="btn p-1 ">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    width="16"
                    height="16"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-xl-4">
            <div className="scan-card d-flex border-blk p-3 justify-content-between">
              <div className="d-flex flex-wrap gap-3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9jEGfp_OlPM_ZQxnPQB7bAqDoHS1UAYcP1g&s"
                  alt=""
                />
                <div className="scan-details">
                  <p className="scan-code mb-1 d-flex align-items-center gap-2">
                    {" "}
                    <span className="barcode-icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        version="1.1"
                        width="16"
                        height="16"
                        x="0"
                        y="0"
                        viewBox="0 0 511.626 511.627"
                      >
                        <g>
                          <path
                            d="M134.761 54.816h17.699v401.707h-17.699zM98.786 54.816h8.848v401.707h-8.848zM197.568 54.816h8.852v401.707h-8.852zM179.581 54.816h8.852v401.707h-8.852zM26.84 54.816h9.136v401.707H26.84zM53.959 54.816h8.851v401.707h-8.851zM0 54.816h17.987V456.81H0zM215.557 54.816h8.852v401.707h-8.852zM394.856 54.816h17.986v401.707h-17.986zM439.966 54.816h26.837v401.707h-26.837zM475.653 54.816h9.134v401.707h-9.134zM493.64 54.816h17.986V456.81H493.64zM332.045 54.816h17.987v401.707h-17.987zM368.019 54.816h17.987v401.707h-17.987zM296.072 54.816h17.986v401.707h-17.986zM251.243 54.816h17.989v401.707h-17.989z"
                            fill="#000000"
                            opacity="1"
                            data-original="#000000"
                          ></path>
                        </g>
                      </svg>
                    </span>
                    3 163372682834
                  </p>
                  <p className="product-name">Ceresit</p>
                  <p className="product-detail">Cermaic glue mixture</p>
                  <p className="d-flex status align-items-center gap-2 flex-wrap">
                    <span className="success gap-1 d-flex align-items-center">
                      <svg
                        width="14"
                        height="15"
                        viewBox="0 0 14 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="7" cy="7.5" r="7" fill="white" />
                        <path
                          d="M4 7.5L6.08333 9.58333L9.83333 5"
                          stroke="#A2B81C"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                      Compliant
                    </span>
                    <span className="gap-1 hour d-flex align-items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                        />
                      </svg>
                      1 hour ago
                    </span>
                  </p>
                </div>
              </div>
              <div className="d-flex gap-1 align-items-start">
                <button className="btn p-1 ">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    width="16"
                    height="16"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                </button>
                <button className="btn p-1 ">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    width="16"
                    height="16"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};