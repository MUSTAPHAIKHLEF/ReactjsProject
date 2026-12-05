
function Validation(values) {
    let errors = {};

    const name_pattern = /^[a-zA-Z\s]+$/;
    const password_pattern = /^.{8,}$/;

    if (values.name === "") {
        errors.name = "Name should not be empty";
    } else if (!name_pattern.test(values.name)) {
        errors.name = "Name didn't match";
    } else {
        errors.name = "";
    }

    if (values.password === "") {
        errors.password = "Password should not be empty";
    } else if (!password_pattern.test(values.password)) {
        errors.password = "Password must contain at least 8 characters";
    } else {
        errors.password = "";
    }

    return errors;
}

export default Validation;
