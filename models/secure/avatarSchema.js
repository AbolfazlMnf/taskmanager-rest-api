const Yup = require("yup");

const avatarSchema = Yup.object().shape({
  name: Yup.string().required("the avatar is required"),
  size: Yup.number().max(3000000, "the image size cant be more than 3mb"),
  mimetype: Yup.mixed().oneOf(
    ["image/jpeg", "image/png"],
    "you can just set jpeg or png type",
  ),
});

module.exports = avatarSchema;
