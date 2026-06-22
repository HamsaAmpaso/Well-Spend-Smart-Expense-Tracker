import { getAllEXpensesAPICaller } from "./api-callers.js";
import { getAllFoodEXpensesAPICaller } from "./api-callers.js";
import { getAllTranspoEXpensesAPICaller } from "./api-callers.js";
import { getAllOthersEXpensesAPICaller } from "./api-callers.js";
import { deleteExpenseAPICaller } from "./api-callers.js";
import { editExpenseAPICaller } from "./api-callers.js";
import { addExpenseAPICaller } from "./api-callers.js";
import { rankingsAPICaller } from "./api-callers.js";
import { archivedExpensesAPICaller } from "./api-callers.js";
import { undoDeleteAPICaller } from "./api-callers.js";
import { getDashboardInfoAPICaller } from "./api-callers.js";
import { editExpenseTargetAPICaller } from "./api-callers.js";
(()=>{
  
  const inputs = document.querySelectorAll(
  "#name, #date, #amount, #category, #new-target"
  );

  const edit_box = document.querySelector("#edit-box");
  const id_error = document.querySelector("#id-error-edit");
  const id_input = document.querySelector("#id-edit");
  const name_edit_error = document.querySelector("#name-error-edit");
  const name_edit_input = document.querySelector("#name-edit");
  const date_edit_error = document.querySelector("#date-error-edit");
  const date_edit_input = document.querySelector("#date-edit");
  const amount_edit_error = document.querySelector("#amount-error-edit");
  const amount_edit_input = document.querySelector("#amount-edit");
  const category_edit_error = document.querySelector("#category-error-edit");
  const category_edit_input = document.querySelector("#category-edit");






  const categories = ["food", "transpo", "others"];
  const categories2 = ["food", "transpo", "others", "all"];
  const sidebar = document.querySelector(".sidebar");
  const open_sidebar_btn = document.querySelector(".open");
  const screen_size = window.matchMedia("(max-width: 768px)");
  const add_box = document.querySelector("#show-add-box");
  const overlay = document.querySelector(".overlay");
  const name_add_input = document.querySelector("#name");
  const name_error = document.querySelector("#name-error");
  const date_add_input = document.querySelector("#date");
  const date_error = document.querySelector("#date-error");
  const amount_add_input = document.querySelector("#amount");
  const amount_error = document.querySelector("#amount-error");
  const category_add_input = document.querySelector("#category");
  const category_error = document.querySelector("#category-error");
  const list = document.querySelector(".categories");
  const list2 = document.querySelector(".categories2");
  const change_box = document.querySelector("#change-target-box");
  const target_error = document.querySelector("#target-error");
  const target_input = document.querySelector("#new-target");
  const main = document.querySelector(".main");
  const picker = document.querySelector(".category-picker");
  const picker_list = document.querySelector(".list");
  const delete_svg = `<svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 -960 960 960"  ><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>`
  const edit_svg = `<svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 -960 960 960"  ><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>`
  const undelete_svg = `<svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 -960 960 960" ><path d="m656-120-56-56 84-84-84-84 56-56 84 84 84-84 56 56-83 84 83 84-56 56-84-83-84 83Zm-176 0q-138 0-240.5-91.5T122-440h82q14 104 92.5 172T480-200q11 0 20.5-.5T520-203v81q-10 1-19.5 1.5t-20.5.5ZM120-560v-240h80v94q51-64 124.5-99T480-840q150 0 255 105t105 255h-80q0-117-81.5-198.5T480-760q-69 0-129 32t-101 88h110v80H120Zm414 190-94-94v-216h80v184l56 56-42 70Z"/></svg>`
 
 
  function expensesRenderer(arr){
    picker.classList.add("using");
    main.classList.remove("errored");
    main.innerHTML= "";
    main.classList.add("expenses");
    main.classList.remove("expenses-archived");
    main.classList.remove("expenses-rankings");
    main.classList.remove("dashboard");
 
    arr.forEach((a)=>{
       const expense_box = document.createElement("div");
       expense_box.classList.add("expense-box");
       const name = document.createElement("p");
       name.textContent = `Name: ${a.name}`;
       expense_box.appendChild(name);
       const day = document.createElement("p");
       const day2 = new Date(a.day).toLocaleDateString();
       day.textContent= `Date: ${day2}`;
       expense_box.appendChild(day);
       const amount = document.createElement("p");
       amount.textContent= `Amount: ${a.amount}`;
       expense_box.appendChild(amount);
       const category =  document.createElement("p");
       category.textContent = `Category: ${a.category}`;
       expense_box.appendChild(category);
       const edit = document.createElement("div");
       edit.setAttribute("data-id", a.id);

       edit.addEventListener("click", ()=>{
         edit_box.classList.add("active");
         overlay.classList.add("on");
         id_input.value = edit.dataset.id;
         id_input.disabled = true;
         
       });


       edit.classList.add("btn-box");
       edit.innerHTML = edit_svg;
       expense_box.appendChild(edit);
       const delete_btn = document.createElement("div");
       delete_btn.classList.add("btn-box");
       delete_btn.innerHTML= delete_svg;
       delete_btn.setAttribute("data-id", a.id);
       expense_box.appendChild(delete_btn);
       delete_btn.addEventListener("click", ()=>{deleteExpenseAPICallWrapper(delete_btn.dataset.id)});
       main.appendChild(expense_box);
    })
  }




 function expensesRankingsRenderer(arr){
    picker.classList.remove("using");
    main.classList.remove("errored");
    main.innerHTML= "";
    main.classList.add("expenses-rankings");
    let num = 1;
    arr.forEach((a)=>{
       const expense_box = document.createElement("div");
       expense_box.classList.add("expense-box-rankings");
       const rank = document.createElement("p");
       rank.textContent = num;
       expense_box.appendChild(rank);
       const name = document.createElement("p");
       name.textContent = `Name: ${a.name}`;
       expense_box.appendChild(name);
       const day = document.createElement("p");
       const day2 = new Date(a.day).toLocaleDateString();
       day.textContent= `Date: ${day2}`;
       expense_box.appendChild(day);
       const amount = document.createElement("p");
       amount.textContent= `Amount: ${a.amount}`;
       expense_box.appendChild(amount);
       const category =  document.createElement("p");
       category.textContent = `Category: ${a.category}`;
       expense_box.appendChild(category);
       main.appendChild(expense_box);
       num++;
    });
  }



    function archivedExpensesRenderer(arr){
    picker.classList.remove("using");
    main.classList.remove("errored");
    main.innerHTML= "";
    main.classList.add("expenses-archived");
 
    arr.forEach((a)=>{
       const expense_box = document.createElement("div");
       expense_box.classList.add("expense-box-archived");
       const name = document.createElement("p");
       name.textContent = `Name: ${a.name}`;
       expense_box.appendChild(name);
       const day = document.createElement("p");
       const day2 = new Date(a.day).toLocaleDateString();
       day.textContent= `Date: ${day2}`;
       expense_box.appendChild(day);
       const amount = document.createElement("p");
       amount.textContent= `Amount: ${a.amount}`;
       expense_box.appendChild(amount);
       const category =  document.createElement("p");
       category.textContent = `Category: ${a.category}`;
       expense_box.appendChild(category);
       

       
       const undelete_btn = document.createElement("div");
       undelete_btn.classList.add("btn-box");
       undelete_btn.innerHTML= undelete_svg;
       undelete_btn.setAttribute("data-id", a.id);
       expense_box.appendChild(undelete_btn);
       undelete_btn.addEventListener("click", ()=>{undoDeleteExpenseAPICallerWrapper(undelete_btn.dataset.id)});
       main.appendChild(expense_box);
    });
  }

  function dashboardRenderer(arr){
    main.innerHTML= "";
    main.classList.remove("errored");
    picker.classList.remove("using");
    main.classList.remove("expenses");
    main.classList.remove("expenses-archived");
    main.classList.remove("expenses-rankings");
    main.classList.add("dashboard");
    const target_div = document.createElement("div");
    target_div.classList.add("target-boxes");
    const target = Number(arr[0].target);
    const average = Math.floor(Number(arr[0].average));
    const target_amount = document.createElement("p");
    target_amount.textContent = `Target Expense per day: ${target} pesos`;
    const target_result_p = document.createElement("p");
    let target_result = "";
    if(target > average){
      target_result = `Your average expense per day: ${average} pesos is lower than target expense per day`;
    }else if(target === average){
      target_result = `Your average expense per day: ${average} pesos is equal to your target expense per day`;
    }else{
      target_result = `Your average expense per day: ${average} pesos is higher than your target expense per day.`;
    }
    target_result_p.textContent = target_result;
    target_div.appendChild(target_amount);
    target_div.appendChild(target_result_p);

    main.appendChild(target_div);

    const number_of_days_logged_div = document.createElement("div");
    const num_of_days_num = Number(arr[0].number_of_days);
    const num_text = document.createElement("p");
    num_text.textContent = `Number of days logged in the system: ${num_of_days_num}`;
    number_of_days_logged_div.classList.add("boxes");
    number_of_days_logged_div.id = "num";
    number_of_days_logged_div.appendChild(num_text)
    main.appendChild(number_of_days_logged_div);

    const total_div = document.createElement("div");
    const total = Number(arr[0].total_expenses);
    const total_text = document.createElement("p");
    total_text.textContent = `Total expenses for all logged days in the system: ${total} pesos`;
    total_div.classList.add("boxes");
    total_div.id = "total";
    total_div.appendChild(total_text);
    main.appendChild(total_div);

    const average_div = document.createElement("div");
    average_div.classList.add("boxes");
    average_div.id = "average";
    const average_text = document.createElement("p");
    average_text.textContent = `Average expense per day: ${average} pesos`;
    average_div.appendChild(average_text);
    main.appendChild(average_div);

    const high_div = document.createElement("div");
    high_div.classList.add("boxes");
    high_div.id = "high";
    const high_num = Number(arr[0].total_highest);
    const high_day = new Date(arr[0].highest_day).toLocaleDateString();
    const high_text = document.createElement("p");
    high_text.textContent = `Highest expense day: ${high_day} total expense for this day: ${high_num} pesos`;
    high_div.appendChild(high_text);
    main.appendChild(high_div);

    const lowest_div = document.createElement("div");
    lowest_div.classList.add("boxes");
    lowest_div.id = "low";
    const low_num = Number(arr[0].total_lowest);
    const low_day = new Date(arr[0].lowest_day).toLocaleDateString();
    const low_text = document.createElement("p");
    low_text.textContent = `Lowest expense day: ${low_day} total expense for this day: ${low_num} pesos`;
    lowest_div.appendChild(low_text);
    main.appendChild(lowest_div);

    const day_with_most_transactions_div = document.createElement("div");
    day_with_most_transactions_div.classList.add("boxes");
    day_with_most_transactions_div.id = "most";
    const most_day = new Date(arr[0].day_with_most_transactions).toLocaleDateString();
    const num_of_t = Number(arr[0].t_count);
    const most_text = document.createElement("p");
    most_text.textContent = `Day with most transactions: ${most_day} number of transactions: ${num_of_t}`;
    day_with_most_transactions_div.appendChild(most_text);
    main.appendChild(day_with_most_transactions_div);

    const food_div = document.createElement("div");
    food_div.classList.add("boxes");
    food_div.id = "food-box";
    const total_food_num = Number(arr[0].total_food);
    const food_text = document.createElement("p");
    food_text.textContent = `Total expense on food and beverages: ${total_food_num} pesos`;
    food_div.appendChild(food_text);
    main.appendChild(food_div);

    const transpo_div = document.createElement("div");
    transpo_div.classList.add("boxes");
    transpo_div.id = "transpo-box";
    const total_transpo_num = Number(arr[0].total_transpo);
    const transpo_text = document.createElement("p");
    transpo_text.textContent = `Total expense on transportation: ${total_transpo_num} pesos`;
    transpo_div.appendChild(transpo_text);
    main.appendChild(transpo_div);

    const others_div = document.createElement("div");
    others_div.classList.add("boxes");
    others_div.id = "others-box";
    const total_others_num = Number(arr[0].total_others);
    const others_text = document.createElement("p");
    others_text.textContent = `Total expense on miscelleneous fees: ${total_others_num} pesos`;
    others_div.appendChild(others_text);
    main.appendChild(others_div);
  }




















  async function getAllExpensesAPICallerWrapper(){
    try{
      const expenses_obj = await getAllEXpensesAPICaller();
      if(!expenses_obj.success){
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with getting all expenses, please refresh page!</h2>`;
        return;
      }else{
      console.log(expenses_obj);
      if(expenses_obj.data.rows.length === 0){
        main.classList.remove("expenses");
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2>There is currently no expenses logged into the system.</h2>`;
        return;
           }
      expensesRenderer(expenses_obj.data.rows);
      }
    }catch(err){
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with getting all expenses, please refresh page!</h2>`;
    }
  }

    async function getAllFoodExpensesAPICallerWrapper(){
    try{
      const expenses_obj = await getAllFoodEXpensesAPICaller();
      if(!expenses_obj.success){
        main.classList.remove("expenses");
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with getting all food expenses, please refresh page!</h2>`;
        return;
      }else{
      console.log(expenses_obj);

      if(expenses_obj.data.rows.length === 0){
        main.classList.remove("expenses");
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2>There is currently no food expenses logged into the system.</h2>`;
        return;
           }
      expensesRenderer(expenses_obj.data.rows);
      }
      
    }catch(err){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with getting all food expenses, please refresh page!</h2>`;
    }
  }

   async function getAllTranspoExpensesAPICallerWrapper(){
    try{
      const expenses_obj = await getAllTranspoEXpensesAPICaller();
      if(!expenses_obj.success){
        main.classList.remove("expenses");
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with getting all transpo expenses, please refresh page!</h2>`;
        return;
      }else{
      console.log(expenses_obj);
      if(expenses_obj.data.rows.length === 0){
        main.classList.remove("expenses");
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2>There is currently no transpo expenses logged into the system.</h2>`;
        return;
           }
      expensesRenderer(expenses_obj.data.rows);
      }
    }catch(err){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with getting all transpo expenses, please refresh page!</h2>`;
    }
  }

  async function getAllOthersExpensesAPICallerWrapper(){
    try{
      const expenses_obj = await getAllOthersEXpensesAPICaller();
      if(!expenses_obj.success){
        main.classList.remove("expenses");
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with getting all others expenses, please refresh page!</h2>`;
        return;
      }else{
      console.log(expenses_obj);
      if(expenses_obj.data.rows.length === 0){
        main.classList.remove("expenses");
        main.innerHTML= "";
        main.classList.add("errored");
        main.innerHTML= `<h2>There is currently no misccelleneous expenses logged into the system.</h2>`;
        return;
           }
      expensesRenderer(expenses_obj.data.rows);
      }
    }catch(err){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with getting all others expenses, please refresh page!</h2>`;
    }
  }

  async function deleteExpenseAPICallWrapper(n){
    try{
       const result_for_deleting = await deleteExpenseAPICaller(n);
       if(!result_for_deleting.success){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with deleting an expense, please refresh page!</h2>`;
        return;
       }
       console.log(result_for_deleting);
       getAllExpensesAPICallerWrapper();
    }catch(err){
       main.innerHTML= "";
       main.classList.remove("expenses");
       main.classList.add("errored");
       main.innerHTML= `<h2> Something went wrong with deleting an expense, please refresh page!</h2>`;
    }
  }

  async function editExpenseAPICallerWrapper(id, name, day, amount, category){
    try{
       const result_for_editing = await editExpenseAPICaller(id, name, day, amount, category);
       if(!result_for_editing.success){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong with editing an expense, please refresh page!</h2>`;
        return;
       }
       getAllExpensesAPICallerWrapper();
    }catch(err){
       main.innerHTML= "";
       main.classList.remove("expenses");
       main.classList.add("errored");
       main.innerHTML= `<h2> Something went wrong with editing an expense, please refresh page!</h2>`;
    }
  }

  async function addExpenseAPICallerWrapper(name, day, amount, category){
    try{
       const result_for_adding = await addExpenseAPICaller(name, day, amount, category);
       if(!result_for_adding.success){
         main.innerHTML= "";
         main.classList.remove("expenses");
         main.classList.add("errored");
         main.innerHTML= `<h2> Something went wrong when adding an expense, please refresh page!</h2>`;
         return;
       }
       getAllExpensesAPICallerWrapper();
    }catch(err){
       main.innerHTML= "";
       main.classList.remove("expenses");
       main.classList.add("errored");
       main.innerHTML= `<h2> Something went wrong when adding an expense, please refresh page!</h2>`;
    }
  }
  

  async function rankingsAPICallerWrapper(){
    try{
       const result_for_rankings = await rankingsAPICaller();
       if(!result_for_rankings.success){
         main.innerHTML= "";
         main.classList.remove("expenses");
         main.classList.add("errored");
         main.innerHTML= `<h2> Something went wrong while loading expense rankings, please refresh page!</h2>`;
       }
        expensesRankingsRenderer(result_for_rankings.data.rows);
    }catch(err){
       main.innerHTML= "";
       main.classList.remove("expenses");
       main.classList.add("errored");
       main.innerHTML= `<h2> Something went wrong while loading expense rankings, please refresh page!</h2>`;
    }
  }

  async function archivedExpensesAPICallerWrapper(){
    try{
       const result_for_archived = await archivedExpensesAPICaller();
       if(!result_for_archived.success){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong while loading archived expense rankings, please refresh page!</h2>`;
       }
       archivedExpensesRenderer(result_for_archived.data.rows);
    }catch(err){
       main.innerHTML= "";
       main.classList.remove("expenses");
       main.classList.add("errored");
       main.innerHTML= `<h2> Something went wrong while loading archived expense rankings, please refresh page!</h2>`;
    }
  }

  async function undoDeleteExpenseAPICallerWrapper(id){
    try{
      const result_for_undo = await undoDeleteAPICaller(id);
      if(!result_for_undo.success){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong while recovering an archived expense, please refresh page!</h2>`;
        return;
      }
      getAllExpensesAPICallerWrapper();
      
    }catch(err){
      main.innerHTML= "";
      main.classList.remove("expenses");
      main.classList.add("errored");
      main.innerHTML= `<h2> Something went wrong while recovering an archived expense, please refresh page!</h2>`;
    }
  }

  async function getDashboardInfoAPICallerWrapper(){
    try{
      const expenses = await getAllEXpensesAPICaller();
      if(!expenses.success){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2> Something went wrong while loading the expense dashboard response not okay, please refresh page!</h2>`;
        return;
      }
      if(expenses.data.rows.length === 0){
        main.innerHTML= "";
        main.classList.remove("expenses");
        main.classList.add("errored");
        main.innerHTML= `<h2>There is currently no expenses logged into the system!</h2>`;
        return;
      }

      const dashboardInfo = await getDashboardInfoAPICaller();
      if(!dashboardInfo.success){
         main.innerHTML= "";
         main.classList.remove("expenses");
         main.classList.add("errored");
         main.innerHTML= `<h2> Something went wrong while loading the expense dashboard, please refresh page!</h2>`;
         return;
      } 

      console.log(dashboardInfo.data.rows);
      dashboardRenderer(dashboardInfo.data.rows);

    }catch(err){
      main.innerHTML= "";
      main.classList.remove("expenses");
      main.classList.add("errored");
      main.innerHTML= `<h2> Something went wrong while loading the expense dashboard, please refresh page!</h2>`;
    }
  }

  async function editExpenseTargetAPICallerWrapper(amount){
    try{
      const editing_expense_target = await editExpenseTargetAPICaller(amount);
      if(!editing_expense_target.success){
         main.innerHTML= "";
         main.classList.remove("expenses");
         main.classList.add("errored");
         main.innerHTML= `<h2> Something went wrong while editing your daily expense target, please refresh page!</h2>`;
      }
      getDashboardInfoAPICallerWrapper();
    }catch(err){
      main.innerHTML= "";
      main.classList.remove("expenses");
      main.classList.add("errored");
      main.innerHTML= `<h2> Something went wrong while editing your daily expense target, please refresh page!</h2>`;
    }
  }



  const screen_handler = function (e){
    if(e.matches){
      sidebar.classList.remove("opened");
      open_sidebar_btn.classList.remove("hide");
    }
  }

  inputs.forEach((e)=>{
    e.addEventListener("input", ()=>{
     name_error.classList.remove("used");
     date_error.classList.remove("used");
     amount_error.classList.remove("used");
     category_error.classList.remove("used");
     name_error.textContent = "";
     date_error.textContent = "";
     amount_error.textContent = "";
     category_error.textContent = "";
    target_error.textContent = "";
    target_error.classList.remove("used");
    
    });
  });
  screen_size.addEventListener("change", screen_handler);

  document.addEventListener("click", (e)=>{
   if(e.target.closest(".open")){
      sidebar.classList.add("opened");
      open_sidebar_btn.classList.add("hide");
   }
   if(e.target.closest("#close")){
     sidebar.classList.remove("opened");
      open_sidebar_btn.classList.remove("hide");
   }
   if(e.target.closest("#show-add")){
      add_box.classList.add("active");
      overlay.classList.add("on");
   }


   if(e.target.closest("#final-add")){
    let hasError = false;
    if(name_add_input.value.trim() === ""){
      name_error.textContent = "Please type an expense name!";
      name_error.classList.add("used");
      hasError = true;
    }
    if(date_add_input.value.trim() === ""){
      date_error.textContent = "Please type an expense date!";
      date_error.classList.add("used");
      hasError = true;
    }
    const amount = Number(amount_add_input.value.trim());
    if(amount_add_input.value.trim() === "" || isNaN(amount) || amount <= 0){
      amount_error.textContent = "Please type a proper expense amount!";
      amount_error.classList.add("used");
      hasError = true;
    }
    if(category_add_input.value.trim() === ""){
      category_error.textContent = "Please type an expense category!";
      category_error.classList.add("used");
      hasError = true;
    }
    if(hasError){
      return;
    }
    const name = name_add_input.value.trim();
    const date = date_add_input.value;
    const category = category_add_input.value.trim();

    addExpenseAPICallerWrapper(name, date, amount, category);
    name_error.classList.remove("used");
    date_error.classList.remove("used");
    amount_error.classList.remove("used");
    category_error.classList.remove("used");
    name_error.textContent = "";
    name_add_input.value = "";
    date_error.textContent = "";
    date_add_input.value = "";
    amount_error.textContent = "";
    amount_add_input.value = "";
    category_error.textContent = "";
    category_add_input.value = "";
    add_box.classList.remove("active");
    overlay.classList.remove("on");
    
   }


   if(e.target.closest("#cancel")){
    name_error.classList.remove("used");
    date_error.classList.remove("used");
    amount_error.classList.remove("used");
    category_error.classList.remove("used");
    name_error.textContent = "";
    name_add_input.value = "";
    date_error.textContent = "";
    date_add_input.value = "";
    amount_error.textContent = "";
    amount_add_input.value = "";
    category_error.textContent = "";
    category_add_input.value = "";
    add_box.classList.remove("active");
    overlay.classList.remove("on");
    list.innerHTML = "";
   }


   if(e.target.closest(".overlay")){
    name_error.classList.remove("used");
    date_error.classList.remove("used");
    amount_error.classList.remove("used");
    category_error.classList.remove("used");
    name_error.textContent = "";
    name_add_input.value = "";
    date_error.textContent = "";
    date_add_input.value = "";
    amount_error.textContent = "";
    amount_add_input.value = "";
    category_error.textContent = "";
    category_add_input.value = "";
    add_box.classList.remove("active");
    overlay.classList.remove("on");
    list.innerHTML = "";
    target_error.textContent = "";
    target_error.classList.remove("used");
    target_input.value = "";
    change_box.classList.remove("active");
    edit_box.classList.remove("active");
    id_input.value = "";
    name_edit_input.value = "";
    date_edit_input.value= "";
    amount_edit_input.value = "";
    category_edit_input.value = "";
    name_edit_error.textContent= "";
    date_edit_error.textContent= "";
    amount_edit_error.textContent= "";
    category_edit_error.textContent= "";
    name_edit_error.classList.remove("used");
    date_edit_error.classList.remove("used");
    amount_edit_error.classList.remove("used");
    category_edit_error.classList.remove("used");
    list2.innerHTML = "";
   }

   if(e.target.closest("#category")){
    list.innerHTML = "";
    categories.forEach((c)=>{
      const li = document.createElement("li");
      li.textContent= c;
      list.appendChild(li);
      li.addEventListener("click", ()=>{
        category_add_input.value = c;
        list.innerHTML = "";
      })
    })
   }

   if(e.target.closest("#target")){
    change_box.classList.add("active");
    overlay.classList.add("on");
   }
   if(e.target.closest("#final-change-target")){
    const target_amount = Number(target_input.value.trim());
    let hasError = false;
    if(target_input.value.trim() === "" || isNaN(target_amount) || target_amount <= 0 ){
     
      target_error.textContent= "Please enter a valid number!";
      target_error.classList.add("used");
      hasError = true;
    }
    if(hasError)return;
    editExpenseTargetAPICallerWrapper(target_amount);
    target_error.textContent = "";
    target_error.classList.remove("used");
    target_input.value = "";
    change_box.classList.remove("active");
    overlay.classList.remove("on");
   }
   if(e.target.closest("#cancel-change-target")){
    target_error.textContent = "";
    target_error.classList.remove("used");
    target_input.value = "";
    change_box.classList.remove("active");
    overlay.classList.remove("on");
   }

   if(e.target.closest("#expenses")){
      
      getAllExpensesAPICallerWrapper();
      sidebar.classList.remove("opened");
      open_sidebar_btn.classList.remove("hide");
      
   }
   const btns= ["foods", "transpos", "otherss", "all"];
   if(e.target.closest(".category-picker")){
    let num = 0;
    picker_list.innerHTML="";
      categories2.forEach((c)=>{
        const li = document.createElement("li");
        li.textContent = c;
        li.id = btns[num];
        num++;
        picker_list.appendChild(li);

      });
   }

   if(e.target.closest("#foods")){
    picker_list.innerHTML= "";
    getAllFoodExpensesAPICallerWrapper();
    
   }

    if(e.target.closest("#transpos")){
    picker_list.innerHTML= "";
    getAllTranspoExpensesAPICallerWrapper();
    
   }
   if(e.target.closest("#all")){
    picker_list.innerHTML= "";
    getAllExpensesAPICallerWrapper();
   }
   if(e.target.closest("#otherss")){
    picker_list.innerHTML= "";
    getAllOthersExpensesAPICallerWrapper();
   }

   if(e.target.closest("#cancel3")){
    edit_box.classList.remove("active");
    overlay.classList.remove("on");
    id_input.value = "";
    name_edit_input.value = "";
    date_edit_input.value= "";
    amount_edit_input.value = "";
    category_edit_input.value = "";
    name_edit_error.textContent= "";
    date_edit_error.textContent= "";
    amount_edit_error.textContent= "";
    category_edit_error.textContent= "";
    name_edit_error.classList.remove("used");
    date_edit_error.classList.remove("used");
    amount_edit_error.classList.remove("used");
    category_edit_error.classList.remove("used");
    list2.innerHTML = "";

   }
   if(e.target.closest("#final-edit")){
    let hasError = false;
    if(name_edit_input.value.trim() === ""){
       name_edit_error.textContent = "Please enter a new expense name!";
       name_edit_error.classList.add("used");
       hasError = true;
    }
    if(date_edit_input.value === ""){
       date_edit_error.textContent = "Please enter a new expense date!";
       date_edit_error.classList.add("used");
       hasError = true;
    }
    const amount = Number(amount_edit_input.value.trim());
    if(amount_edit_input.value.trim() === "" || isNaN(amount) || amount <= 0){
      amount_edit_error.textContent = "Please enter a new expense amount!";
      amount_edit_error.classList.add("used");
      hasError = true;
    }
    if(category_edit_input.value.trim() === ""){
      category_edit_error.textContent = "Please enter a new expense amount!";
      category_edit_error.classList.add("used");
      hasError = true;
    }
    if(hasError)return;
    const expense_id = Number(id_input.value.trim());
    const name = name_edit_input.value.trim();
    const day = date_edit_input.value;
    const c = category_edit_input.value.trim();

    editExpenseAPICallerWrapper(expense_id, name, day, amount, c);

    edit_box.classList.remove("active");
    overlay.classList.remove("on");
    id_input.value = "";
    name_edit_input.value = "";
    date_edit_input.value= "";
    amount_edit_input.value = "";
    category_edit_input.value = "";
    name_edit_error.textContent= "";
    date_edit_error.textContent= "";
    amount_edit_error.textContent= "";
    category_edit_error.textContent= "";
    name_edit_error.classList.remove("used");
    date_edit_error.classList.remove("used");
    amount_edit_error.classList.remove("used");
    category_edit_error.classList.remove("used");
    list2.innerHTML = "";


   }

  if(e.target.closest("#category-edit")){
    list2.innerHTML = "";
    categories.forEach((c)=>{
      const li = document.createElement("li");
      li.textContent= c;
      list2.appendChild(li);
      li.addEventListener("click", ()=>{
        category_edit_input.value = c;
        list2.innerHTML = "";
      })
    })
   }

   if(e.target.closest("#ranking")){
    rankingsAPICallerWrapper();
   }

   if(e.target.closest("#archive")){
    archivedExpensesAPICallerWrapper();
   }

   if(e.target.closest("#dashboard")){
    getDashboardInfoAPICallerWrapper();
   }


   



  });


})();