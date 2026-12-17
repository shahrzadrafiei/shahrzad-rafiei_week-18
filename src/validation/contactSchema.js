import * as yup from "yup";

const contactSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .min(7, "لطفا حداقل ۷ کاراکتر وارد کنید.")
    .required("لطفا حداقل ۷ کاراکتر وارد کنید."),
  email: yup
    .string()
    .trim()
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
      message: "لطفا یک ایمیل معتبر وارد کنید.",
      excludeEmptyString: true,
    })
    .required("لطفا یک ایمیل معتبر وارد کنید."),
  job: yup.string(),
  phone: yup
    .string()
    .matches(/^09\d{9}$/, "لطفا یک شماره تلفن معتبر وارد کنید.")
    .required("لطفا یک شماره تلفن معتبر وارد کنید."),
});

export default contactSchema;
