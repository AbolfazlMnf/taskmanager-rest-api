const Yup = require("yup");

const userValidationSchema = Yup.object().shape({
  name: Yup.string()
    .min(4, "must be more than 4 characters")
    .required("name is required"),
  password: Yup.string()
    .min(4, "password must be at least 4 characters")
    .max(255, "password cant be more than 255 characters")
    .required("password is required"),
  confirmPassword: Yup.string()
    .required("confirmPassword is required")
    .oneOf([Yup.ref("password"), null], "passwords aren't match"),
});

module.exports = userValidationSchema;
