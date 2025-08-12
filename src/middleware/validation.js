export const validation =(scheme)=>{
    return(req,res,next)=>{
        let validationError=[];
        for (const key of Object.keys(scheme)) {
          if (!scheme[key] || typeof scheme[key].validate !== "function") {
        continue;
      }

            const res = scheme[key].validate(req[key],{abortEarly : false});
            if(res?.error){
                validationError.push(res.error.details);
            }
        }
        if(validationError.length){
            return res.status(400).json({ error: validationError });
        }
        return next()
    }
}
export default validation