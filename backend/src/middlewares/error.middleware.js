
export const errorMiddleware = (err, req, res, next) => {
    
    if (process.env.NODE_ENV !== "production") {
        console.error(err);    //print full error details in the backend terminal
    }

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

   
    if (err.name === "CastError") {  //handle invalid mongodb IDs
        statusCode = 400;
        message = `Invalid value for "${err.path}". Check the supplied ID or value.`;
    }

    
    if (err.name === "ValidationError") { //handle Mongoose schema validation errors
        statusCode = 400;
        message = Object.values(err.errors)
            .map((item) => item.message)
            .join(", ");
    }

    
    if (res.headersSent) {   //avoid sending a second response
        return next(err);
    }

    res.status(statusCode).json({
        success: false,
        message,
        errors: err.errors || []
    });
};
