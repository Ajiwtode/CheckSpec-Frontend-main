import React from "react";
import styles from "../../../../assets/styles/card.module.scss";
import { formatDateToDDMMYYYY } from "../../../../utils/dateFormats";
import { useNavigate } from 'react-router-dom';
interface DefectCardProps {
    item: {
        id?: string | number;
        uploaded_file_url?: string;
        title?: string;
        created_by_name?: string;
        created_at?: string | Date;
        // Add other properties as needed
    };
    handleOpen: () => void;
}


export const DefectCard: React.FC<DefectCardProps> = ({ item, handleOpen }) => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/defect-wizards/' + item?.id);
    }
    return (
        <div className={`${styles.customCard}`}>
            <div className="d-flex flex-column flex-grow-1" onClick={() => handleClick()} style={{ cursor: "pointer" }}>
                <img
                    src={item?.uploaded_file_url?.replace(
                        "https://sdeiaiml.com/",
                        "https://sdeiaiml.com:9119/"
                    )}
                    className={styles.cardImgTop}
                    alt="..."
                />

                <div className={`${styles.cardBody}`}>
                    <p className={`${styles.cardTitle}`}> {item?.title}</p>

                    <p className={`${styles.cardText}`}>
                        <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="none"
                            viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                        </svg>
                        {item?.created_by_name}
                    </p>

                    <p className={`${styles.cardText}`}>
                        <svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" fill="none"
                            viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                        </svg>
                        {item?.created_at ? formatDateToDDMMYYYY(
                            typeof item.created_at === "string"
                                ? new Date(item.created_at)
                                : item.created_at
                        ) : ""}
                    </p>
                </div>
            </div>

            <div className={`d-flex justify-content-end gap-2 ${styles.cardFooter}`}>
                {/* Existing Footer Icon */}
                <a href="#" onClick={() => handleOpen()}>
                    <svg
                        width='18'
                        height='18'
                        viewBox='0 0 18 18'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'
                    >
                        <path
                            d='M17.3859 6.04755L13.3114 1.97298C12.9752 1.63678 12.6341 1.46631 12.2978 1.46631C11.8361 1.46631 11.2969 1.81752 11.2969 2.80734V4.19454C8.33657 4.32356 5.57205 5.53761 3.46352 7.64604C1.23026 9.87913 0.000246119 12.8483 2.55937e-08 16.0065C-3.44424e-05 16.1171 0.0347465 16.225 0.0994171 16.3148C0.164088 16.4046 0.25537 16.4718 0.360337 16.5068C0.465303 16.5419 0.578633 16.543 0.684278 16.51C0.789922 16.4771 0.882525 16.4118 0.948973 16.3233C3.43863 13.0093 7.18703 11.0508 11.2969 10.8961V12.2619C11.2969 13.2517 11.8361 13.6029 12.2978 13.603H12.2978C12.6341 13.603 12.9752 13.4325 13.3114 13.0963L17.3859 9.0217C17.7819 8.62577 18 8.09766 18 7.53466C18 6.97164 17.7819 6.44352 17.3859 6.04755ZM16.6402 8.27593L12.5656 12.3506C12.4874 12.4287 12.4227 12.4781 12.375 12.5081C12.3624 12.4531 12.3516 12.3724 12.3516 12.2619V10.3589C12.3516 10.0677 12.1154 9.83156 11.8242 9.83156C9.48115 9.83156 7.24222 10.3684 5.16973 11.4271C3.68191 12.1871 2.32186 13.2103 1.17011 14.4287C1.9363 9.23623 6.42231 5.23777 11.8242 5.23777C12.1154 5.23777 12.3516 5.00166 12.3516 4.71042V2.80734C12.3516 2.69685 12.3624 2.61616 12.3749 2.56125C12.4227 2.59124 12.4874 2.6406 12.5656 2.71875L16.6402 6.79336C16.837 6.99013 16.9453 7.25338 16.9453 7.53466C16.9453 7.81591 16.837 8.07916 16.6402 8.27593Z'
                            fill='#565C66'
                        />
                    </svg>
                </a>
            </div>
        </div>
    );
};
