import profileIcon from '@/assets/images/profile-icon.jpg';

export const ROOT_DIR = import.meta.env.BASE_URL;

// files in the public dir are served at the root path
const IMG_DIR = ROOT_DIR + "images/";

export const getPostImg = (postid) => {
    return (postid > 0)
    ? `${IMG_DIR}posts/${postid}.jpg`
    : "";
}

export const getUserImg = (userid) => {
    return (userid > 0)
        ? `${IMG_DIR}profile/${userid}.jpg`
        : profileIcon;
};