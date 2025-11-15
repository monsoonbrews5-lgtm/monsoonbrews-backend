export const validate = (schema) => async (req, res, next) => {
    try {
      const validated = await schema.parseAsync(req.body);
      req.validated = validated;
      next();
    } catch (error) {
      // console.log(error.message)
      // console.log(error);
      return res.status(400).json({
        success: false,
        message: error.message,
        errors: error.errors
      });
    }
  };
  