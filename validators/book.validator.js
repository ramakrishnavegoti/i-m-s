const { body, validationResult, param } = require("express-validator");
const createBookValidator = [
  body("bookName")
    .notEmpty()
    .withMessage((value, { req }) => {
      return req.t("booknameisrequired");
    })
    .isLength({ min: 2, max: 100 })
    .withMessage((value, { req }) => {
      return req.t("booknamevalidation", { min: 2, max: 100 });
    }),
  body("countInStock")
    .notEmpty()
    .withMessage((value, { req }) => {
      return req.t("countinstockisrequired");
    })
    .isInt({ min: 0, max: 1000 })
    .withMessage((value, { req }) => {
      return req.t("countinstockvalidation", { min: 0, max: 1000 });
    }),
  body("price")
    .notEmpty()
    .withMessage((value, { req }) => {
      return req.t("priceisrequired");
    })
    .isFloat({ min: 1, max: 1000 })
    .withMessage((value, { req }) => {
      return req.t("pricevalidation", { min: 1, max: 1000 });
    }),
  body("image")
    .optional()
    .isURL()
    .withMessage((value, { req }) => {
      return req.t("imageisrequired");
    })
    .matches(/\.(jpg|jpeg|png|webp|avif|gif|svg)$/)
    .withMessage((value, { req }) => {
      return req.t("imagevalidation");
    }),
];

const updateBookValidator = [
  body("bookName")
    .optional()
    .isLength({ min: 2, max: 100 })
    .withMessage((value, { req }) => {
      return req.t("booknamevalidation", { min: 2, max: 100 });
    }),
  body("countInStock")
    .optional()
    .isInt({ min: 0, max: 1000 })
    .withMessage((value, { req }) => {
      return req.t("countinstockvalidation", { min: 0, max: 1000 });
    }),
  body("price")
    .optional()
    .isFloat({ min: 1, max: 1000 })
    .withMessage((value, { req }) => {
      return req.t("pricevalidation", { min: 1, max: 1000 });
    }),
  body("image")
    .optional()
    .isURL()
    .withMessage((value, { req }) => {
      return req.t("imageisrequired");
    })
    .matches(/\.(jpg|jpeg|png|webp|avif|gif|svg)$/)
    .withMessage((value, { req }) => {
      return req.t("imagevalidation");
    }),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};
const idValidator = param("id").isMongoId().withMessage((value, { req }) => {
  return req.t("invalidbookid");
});

module.exports = {
  createBookValidator,
  updateBookValidator,
  handleValidationErrors,
  idValidator,
};
