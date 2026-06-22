

export function centralizedError(req,res,next){
res.status(500).json({
    success: false,
    message: "server error from centralized error",
    error_type: "centralized"
})
}

export function asyncHandler (controller){
    return async(req,res,next)=>{
        try{
            await controller(req,res,next);
        }catch(err){
            next(err);
        }
    }
}