import React, { useEffect, useState } from 'react'
import {v4 as uid} from 'uuid'
import Form from './Form'
import History from './History'
import BalanceContainer from './BalanceContainer'

function ExpenseContainer(){

    //npm i uuid  -to create unique id should be given in terminal


   const[expense,setExpense]=useState([])



  async function addExpense(title,amount){
        try{
        const newExpense= await fetch ("https://expensetracker-bhju.onrender.com/post",{
        method:"post",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({title,amount})
        })
        const data = await newExpense .json()

          setExpense([ ...expense,data.expense]);

        console.log(data)
    }catch(error){
        console.log(error)
    }
}

async function getExpenses() {
    try{
        const response=await fetch("https://expensetracker-bhju.onrender.com/get")
        const data=await response.json()
        setExpense(data.expenses)
     
    }
    catch(error){
        console.log("error in fetching expense",error)
    }
}

useEffect(()=>{
    getExpenses();
}, [])




   async function deleteExpense(id) {
    await fetch(`https://expensetracker-bhju.onrender.com/delete/${id}`,{
    method:"DELETE"
    })
     getExpenses();

   }   

    return(
        <div className='expense-container'>
            
            <BalanceContainer expense={expense}/>
            <Form addExpense={addExpense}/>
            <History expense={expense} deleteExpense={deleteExpense}/>
        </div>
    )
}
export default ExpenseContainer