
import { pool } from "./db.js";
export async function getAllExpensesQuery(){
    try{
      const result = await pool.query('SELECT * FROM expenses WHERE deleted_at IS NULL ORDER BY day asc');
      
      const results = {
        rowCount: result.rowCount,
        rows: result.rows
      }
      return results;
    }catch(err){
      console.log(err);
      throw err;
    }
  
}
export async function getFoodAllExpensesQuery(){
    try{
      const result = await pool.query('SELECT * FROM expenses WHERE deleted_at IS NULL AND category = $1 ORDER BY day asc', ['food']);
      
      const results = {
        rowCount: result.rowCount,
        rows: result.rows
      }
      
      return results;
    }catch(err){
      console.log(err);
      throw err;
    }
  
}

export async function getTranspoAllExpensesQuery(){
    try{
      const result = await pool.query('SELECT * FROM expenses WHERE deleted_at IS NULL AND category = $1 ORDER BY day asc', ['transpo']);
      
      const results = {
        rowCount: result.rowCount,
        rows: result.rows
      }
      
      return results;
    }catch(err){
      console.log(err);
      throw err;
    }
  
}

export async function getOthersAllExpensesQuery(){
    try{
      const result = await pool.query('SELECT * FROM expenses WHERE deleted_at IS NULL AND category = $1 ORDER BY day asc', ['others']);
      
      const results = {
        rowCount: result.rowCount,
        rows: result.rows
      }
      
      return results;
    }catch(err){
      console.log(err);
      throw err;
    }
  
}


export async function deleteExpenseQuery(id){
  try{
     const result = await pool.query('UPDATE expenses set deleted_at = NOW() WHERE id = $1', [id]);
  }catch(err){
    console.log(err);
    throw err;
  }
}

export async function editExpenseQuery(id, name, day, amount, category){
  try{
     const result = await pool.query('UPDATE expenses SET name = $1, day = $2, amount = $3, category = $4 WHERE id = $5', [name, day, amount, category, id]);
  }catch(err){
    console.log(err);
    throw err;
  }
}

export async function addExpenseQuery( name, day, amount, category){
  try{
     const result = await pool.query('INSERT INTO expenses (name, day, amount, category) values ($1, $2, $3, $4)', [name, day, amount, category]);
  }catch(err){
    console.log(err);
    throw err;
  }
}

export async function rankingsQuery(){
  try{
    const result = await pool.query('SELECT * FROM expenses WHERE deleted_at IS NULL ORDER BY amount DESC LIMIT 10');
    const results = {
        rowCount: result.rowCount,
        rows: result.rows
      }
    return results;
    
  }catch(err){
    console.log(err);
    throw err;
  }
}

export async function archivedQuery(){
  try{
    const result = await pool.query('SELECT * FROM expenses WHERE deleted_at IS NOT NULL ORDER BY day');
    const results = {
        rowCount: result.rowCount,
        rows: result.rows
      }
    return results;
  }catch(err){
    console.log(err);
    throw err;
  }
}

export async function undoDeleteQuery(id){
  try{
     const undo = await pool.query('UPDATE expenses SET deleted_at = NULL WHERE id = $1', [id]);
  }catch(err){
    console.log(err);
    throw err;
  }
}

export async function getDashboardInfoQuery(){
  try{
    const dashboard = await pool.query('SELECT * FROM dashboard');
    const results = {
        rowCount: dashboard.rowCount,
        rows: dashboard.rows
      } 
    return results;
  }catch(err){
    console.log(err);
    throw err;
  }
}

export async function editExpenseTargetQuery(amount){
  try{
    const updating = await pool.query('UPDATE target_expense_per_day set amount = $1 WHERE id = 1', [amount]);
  }catch(err){
    console.log(err);
  }
}





