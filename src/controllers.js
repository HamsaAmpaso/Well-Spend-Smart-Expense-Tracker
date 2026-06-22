


import { editExpenseTargetService, getExpensesService } from "./services.js";
import { getFoodExpensesService } from "./services.js";
import { getTranspoExpensesService } from "./services.js";
import { getOthersExpensesService } from "./services.js";
import { deleteExpenseService } from "./services.js";
import { editExpenseService } from "./services.js";
import { addExpenseService } from "./services.js";
import { rankingsService } from "./services.js";
import { archivedService } from "./services.js";
import { undoDeleteService } from "./services.js";
import { getDashboardInfoService } from "./services.js";

export async function getExpensesController(req,res,next){
    try{
        if(req.query.category === 'food'){
            const expenses = await getFoodExpensesService();
            res.status(200).json({
            success: true,
            data: expenses
        }
        );
        }else if(req.query.category === 'transpo'){
            const expenses = await getTranspoExpensesService();
            res.status(200).json({
            success: true,
            data: expenses
        })}else if(req.query.category === 'others'){
           const expenses = await getOthersExpensesService();
            res.status(200).json({
            success: true,
            data: expenses
        })
        }else if(req.query.category === 'archived'){
            const archived_expenses = await archivedService();
            res.status(200).json({
                success: true,
                data: archived_expenses
            });
        }else{
        const expenses = await getExpensesService();
        res.status(200).json({
            success: true,
            data: expenses
        }
        );
    }


    }catch(err){
        next(err);
    }
}

export async function deleteExpenseController(req,res,next){
    try{
        const id = Number(req.params.id);
        const deleting = await deleteExpenseService(id);

         res.status(200).json({
            success: true,
            message: "Expense deleted successfully"
        });
        
    }catch(err){
        next(err);
    }
}

export async function editExpenseController(req, res, next){
    try{
        const id = Number(req.params.id);
        const name = req.body.name;
        const day = req.body.day;
        const amount = Number(req.body.amount);
        const category = req.body.category;
        const updating = await editExpenseService(id, name, day, amount, category);

        res.status(200).json({
            success: true,
            message: "Expense updated successfully"
        });

    }catch(err){
        next(err);
    }
}

export async function addExpenseController(req,res,next){
    try{
        const name = req.body.name;
        const day = req.body.day;
        const amount = Number(req.body.amount);
        const category = req.body.category;
        const adding = await addExpenseService(name, day, amount, category);

        res.status(200).json({
            success: true,
            message: "Expense added successfully"
        });
    }catch(err){
        next(err);
    }
}

export async function rankingsController(req, res, next){
   try{
      const rankings = await rankingsService();
      res.status(200).json({
        success: true,
        data: rankings
      });
   }catch(err){
      next(err);
   }
}

export async function undoDeleteController(req,res,next){
    try{
       const id = Number(req.params.id);
       const undoing_the_delete = await undoDeleteService(id);
       res.status(200).json({
        success: true,
        message: "Expense recovered from deletion successfully"
       })
    }catch(err){
       next(err);
    }
}

export async function getDashboardInfoController(req,res,next){
    try{
        const dashboardInfo = await getDashboardInfoService();
        res.status(200).json({
            success: true,
            data: dashboardInfo
        });
    }catch(err){
        next(err);
    }
}

export async function editingExpenseTargetController(req,res,next){
    try{ 
         const amount = Number(req.body.amount);
         const editing = await editExpenseTargetService(amount);
         res.status(200).json({
          success: true,
          message: "Expense target edited successfully"
         })

    }catch(err){
         next(err);
    }
}