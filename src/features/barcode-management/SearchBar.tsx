import React from "react";

const SearchBar = () => {
    return (
        <div className="input-group search overflow-hidden">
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
                    strokeWidth="1.5"
                    stroke="currentColor"
                    width="15"
                    height="15"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                    />
                </svg>
            </span>
        </div>
    );
};

export default SearchBar;
