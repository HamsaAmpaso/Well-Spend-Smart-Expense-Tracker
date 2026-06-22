

export async function getAllEXpensesAPICaller(){
  try{
    
   const response = await fetch('http://localhost:3000/api/expenses');
   if(!response.ok){
      return {
        success: false,
        data: null,
        message: "response is not ok"
    }}else{
   
    const datas = await response.json();
    
     return datas;
    }
  
  }catch(err){
     return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

export async function getAllFoodEXpensesAPICaller(){
  try{
    
   const response = await fetch('http://localhost:3000/api/expenses?category=food');
   if(!response.ok){
      return {
        success: false,
        data: null,
        message: "response is not ok"
    }}else{
   
    const datas = await response.json();
    console.log(datas.data.rows);
    return datas;
    
    }
  
  }catch(err){
     return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

export async function getAllTranspoEXpensesAPICaller(){
  try{
    
   const response = await fetch('http://localhost:3000/api/expenses?category=transpo');
   if(!response.ok){
      return {
        success: false,
        data: null,
        message: "response is not ok"
    }}else{
   
    const datas = await response.json();
    console.log(datas.data.rows);
    return datas;
    
    }
  
  }catch(err){
     return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

export async function getAllOthersEXpensesAPICaller(){
  try{
    
   const response = await fetch('http://localhost:3000/api/expenses?category=others');
   if(!response.ok){
      return {
        success: false,
        data: null,
        message: "response is not ok"
    }}else{
   
    const datas = await response.json();
    console.log(datas.data.rows);
    return datas;
    
    }
  
  }catch(err){
     return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}
export async function deleteExpenseAPICaller(n){
  try{
     const deleting = await fetch(`http://localhost:3000/api/expenses/${n}`, {
      method: "DELETE"
     });

     const deleting2 = await deleting.json();

     return deleting2;

  }catch(err){
     return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

export async function editExpenseAPICaller(id, name, day, amount, category){
  try{
    const updating = await fetch(`http://localhost:3000/api/expenses/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        day: day,
        amount: amount,
        category: category
      })
    });

    const updating2 = await updating.json();
    return updating2;

  }catch(err){
    console.log(err);
      return {
        success: false,
        data: null,
        message: "response is not ok"
    }
    
  }
}

export async function addExpenseAPICaller(name, day, amount, category){
  try{
     const adding = await fetch('http://localhost:3000/api/expenses', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        day: day,
        amount: amount,
        category: category
      })
     });

     const adding2 = await adding.json();
     return adding2;

  }catch(err){
     console.log(err);
     return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

export async function rankingsAPICaller(){
  try{
    const response = await fetch('http://localhost:3000/api/expenses/rankings');
    if(!response.ok){
      return {
        success: false,
        data: null,
        message: "response is not ok"
      }
    }
    const rankings = await response.json();
    return rankings;
  }catch(err){
    console.log(err);
    return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

export async function archivedExpensesAPICaller(){
  try{
    const response = await fetch('http://localhost:3000/api/expenses?category=archived');
    if(!response.ok){
      
      return {
        success: false,
        data: null,
        message: "response is not ok"
      }
    }
    const archived_expenses = await response.json();
    return archived_expenses;
  }catch(err){
    console.log(err);
    return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

export async function undoDeleteAPICaller(id){
    try{
      const undo = await fetch(`http://localhost:3000/api/expenses/archived/${id}`, {
        method: "PATCH",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify({
         message: "undo delete"
      })

      });
      const undo2 = await undo.json();
      return undo2;
    }catch(err){
      return {
        success: false,
        data: null,
        message: "response is not ok"
      }
    }
}

export async function getDashboardInfoAPICaller(){
  try{
    const dashboardInfo = await fetch('http://localhost:3000/api/expenses/dashboard');
    if(!dashboardInfo.ok){
      console.log("hahaahaha")
      return {
        success: false,
        data: null,
        message: "response is not ok"
      }
    }

    const dashboardInfo2 = await dashboardInfo.json();
    console.log(dashboardInfo2.data.rows);
    return dashboardInfo2;
  }catch(err){
    return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

export async function editExpenseTargetAPICaller(amount){
  try{
    const editing = await fetch('http://localhost:3000/api/target', {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
        },
      body: JSON.stringify({
        amount: amount
      })
    });

    if(!editing.ok){
       return {
        success: false,
        data: null,
        message: "response is not ok"
       }
    }

    const editing2 = await editing.json();
    console.log("hey");
    console.log(editing2);
    return editing2;
  }catch(err){
    return {
        success: false,
        data: null,
        message: "response is not ok"
    }
  }
}

async function main(){
  await getDashboardInfoAPICaller();
  await editExpenseTargetAPICaller(500);
  await getDashboardInfoAPICaller();
}
main();








