
export function validateName(name, message) {
    const value = name.value.trim();

    if (value === "") {
        message.textContent = "Please enter the plant name.";
        return false;
    }

    if (value.length < 3) {
        message.textContent = "The plant name must be at least 3 characters.";
        return false;
    }

    message.textContent = "";
    return true;
}

export function validateQuantite(number, message) {
    const regex = /^[0-9]+$/;
    const value = number.value.trim();

    if (value === "") {
        message.textContent = "Please enter the quantity.";
        return false;
    }

    if (!regex.test(value)) {
        message.textContent = "Please enter a valid number.";
        return false;
    }

    message.textContent = "";
    return true;
}

export function validatePrice(number, message) {
    const regex = /^[0-9]+(\.[0-9]{1,2})?$/;
    const value = number.value.trim();

    if (value === "") {
        message.textContent = "Please enter a valid price.";
        return false;
    }

    if (!regex.test(value) || Number(value) <= 0) {
        message.textContent = "Please enter a valid price (e.g. 35 or 35.50).";
        return false;
    }

    message.textContent = "";
    return true;
}
