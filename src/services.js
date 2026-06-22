import { getAllExpensesQuery } from "./repositories.js";
import { getFoodAllExpensesQuery } from "./repositories.js";
import { getTranspoAllExpensesQuery } from "./repositories.js";
import { getOthersAllExpensesQuery } from "./repositories.js";
import { deleteExpenseQuery } from "./repositories.js";
import { editExpenseQuery } from "./repositories.js";
import { addExpenseQuery } from "./repositories.js";
import { rankingsQuery } from "./repositories.js";
import { archivedQuery } from "./repositories.js";
import { undoDeleteQuery } from "./repositories.js";
import { getDashboardInfoQuery } from "./repositories.js";
import { editExpenseTargetQuery } from "./repositories.js";
export async function getExpensesService(){
    try{
        const result = await getAllExpensesQuery();
        return result;
    }catch(err){
        console.log(err);
        throw err;
    }
}
export async function getFoodExpensesService(){
    try{
        const result = await getFoodAllExpensesQuery();
        return result;
    }catch(err){
        console.log(err);
        throw err;
    }
}
export async function getTranspoExpensesService(){
    try{
        const result = await getTranspoAllExpensesQuery();
        return result;
    }catch(err){
        console.log(err);
        throw err;
    }
}
export async function getOthersExpensesService(){
    try{
        const result = await getOthersAllExpensesQuery();
        return result;
    }catch(err){
        console.log(err);
        throw err;
    }
}

export async function deleteExpenseService(num){
    try{
        const result = await deleteExpenseQuery(num);
    }catch(err){
        console.log(err);
        throw err;
    }
}

export async function editExpenseService(id, name, day, amount, category){
    try{
       const editing = await editExpenseQuery(id, name, day, amount, category);
    }catch(err){
        console.log(err);
        throw err;
    }
}

export async function addExpenseService(name, day, amount, category){
    try{
        const adding = await addExpenseQuery(name, day, amount, category);
    }catch(err){
        console.log(err);
        throw err;
    }
}

export async function rankingsService(){
    try{
        const rankings = await rankingsQuery();
        return rankings;
    }catch(err){
        console.log(err);
        throw err;
    }
}

export async function archivedService(){
    try{
        const archives = await archivedQuery();
        return archives;
    }catch(err){
        console.log(err);
        throw err;
    }
}

export async function undoDeleteService(id){
    try{
        const undoing = await undoDeleteQuery(id);
    }catch(err){
        console.log(err);
        throw err;
    }
}

export async function getDashboardInfoService(){
    try{
        const dashboard = await getDashboardInfoQuery();
        return dashboard;
    }catch(err){
        console.log(err);
        throw err;
    }
}

export async function editExpenseTargetService(amount){
    try{
        const editing = await editExpenseTargetQuery(amount);
    }catch(err){
        console.log(err);
        throw err;
    }
}