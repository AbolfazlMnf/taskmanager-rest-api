const Yup = require("yup");

exports.taskValidationSchema = Yup.object().shape({
  title: Yup.string()
    .required("the title is required")
    .min(4, "the title must be at least 4 characters")
    .max(255, "the title cant be more than 255 characters"),
  completed: Yup.boolean().oneOf(
    [false, true],
    "completed should be true or false ",
  ),
  description: Yup.string().required("description is required"),
  thumbnail: Yup.object()
    .nullable()
    .shape({
      name: Yup.string(),
      size: Yup.number().max(3000000, "the image size cant be more than 3mb"),
      mimetype: Yup.mixed().oneOf(
        ["image/jpeg", "image/png"],
        "you can just set jpeg or png type",
      ),
    }),
});
