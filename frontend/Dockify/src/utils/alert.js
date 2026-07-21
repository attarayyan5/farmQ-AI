import Swal from "sweetalert2";

export const successAlert = (title, text) => {
    return Swal.fire({
        icon: "success",
        title,
        text,
        confirmButtonText: "OK",
        confirmButtonColor: "#16a34a",
        allowOutsideClick: false,
    });
};

export const errorAlert = (title, text) => {
    return Swal.fire({
        icon: "error",
        title,
        text,
        confirmButtonText: "OK",
        confirmButtonColor: "#dc2626",
        allowOutsideClick: false,
    });
};

export const warningAlert = (title, text) => {
    return Swal.fire({
        icon: "warning",
        title,
        text,
        confirmButtonText: "OK",
        confirmButtonColor: "#f59e0b",
        allowOutsideClick: false,
    });
};

export const confirmAlert = (title, text) => {
    return Swal.fire({
        title,
        text,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#16a34a",
        cancelButtonColor: "#dc2626",
        confirmButtonText: "Yes",
        cancelButtonText: "Cancel",
    });
};


export const alreadyExistsAlert = () => {
    return Swal.fire({
        icon: "warning",
        title: "Account Already Exists",
        text: "An account with this email already exists.",
        showCancelButton: true,
        confirmButtonText: "Login",
        cancelButtonText: "Retry",
        confirmButtonColor: "#16a34a",
        cancelButtonColor: "#6b7280",
        reverseButtons: true,
        allowOutsideClick: false,
    });
};