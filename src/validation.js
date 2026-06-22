import {z} from 'zod';
export const expenseDetailsSchema = z.object({
   name: z.string(),
   day: z.string(),
   amount: z.coerce.number(),
   category: z.enum(["food", "transpo", "others"])
});

export const newExpenseTargetSchema = z.object({
  amount: z.coerce.number()
});

export function validation(schema){
    return (req,res,next)=>{
      const result = schema.safeParse(req.body);
      if(!result.success){
        return res.status(400).json({
          success: false,
          errors: true 
        });
      }
      next();
    };

    
}