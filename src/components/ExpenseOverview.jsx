import { useEffect, useState } from "react";
import { prepareExpenseLineChartData } from "../util/util.js";
import CustomLineChart from ".//CustomLineChart";
import { Plus } from "lucide-react";

const ExpenseOverview=({transactions,onAddExpense})=>{
    const [chartData,setChartData]=useState([]);
    useEffect(()=>{
        const result=prepareExpenseLineChartData(transactions);
        console.log(result);
        setChartData(result);
        return ()=>{};
    },[transactions]);

    return (
            <div className="flex flex-col items-start w-full ">
                <div className="flex justify-between items-center w-full">
                <div >
                    <h5 className="text-lg">
                        Expense Overview 

                    </h5>
                    <p className="text-xs text-gray-400 mt-0 5">
                        track your earnings over time and analyze your Expense trends. 

                    </p>

                </div>
                <button className="add-btn flex items-center justify-center mb-2" onClick={onAddExpense}>
                            <Plus size={15} className="text-lg"/> Add Expense
                        </button>
                        </div>
                <div className=" w-full mt-10">
                    <CustomLineChart data={chartData}/>
                </div>
            </div>
    )
}
export default ExpenseOverview;