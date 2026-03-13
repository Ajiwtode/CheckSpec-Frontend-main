export const loginUser = () => {
    const userDetail = localStorage.getItem('userDetail');
    if (!userDetail) {
        console.warn('No user details found in localStorage.');
        return null;
    }

    // Parse the JSON string into an object
    const parsedUser = JSON.parse(userDetail);
    return parsedUser;
}