import { useEffect, useState } from "react";
import { prepareIncomeLineChartData } from "../util/util.js";
import CustomLineChart from ".//CustomLineChart";
import { Plus } from "lucide-react";

const IncomeOverview=({transactions,onAddIncome})=>{
    const [chartData,setChartData]=useState([]);
    useEffect(()=>{
        const result=prepareIncomeLineChartData(transactions);
        console.log(result);
        setChartData(result);
        return ()=>{};
    },[transactions]);

    return (
            <div className="flex flex-col items-start w-full ">
                <div className="flex justify-between items-center w-full">
                <div >
                    <h5 className="text-lg">
                        Income Overview 

                    </h5>
                    <p className="text-xs text-gray-400 mt-0 5">
                        track your earnings over time and analyze your income trends. 

                    </p>

                </div>
                <button className="add-btn flex items-center justify-center mb-2" onClick={onAddIncome}>
                            <Plus size={15} className="text-lg"/> Add Income
                        </button>
                        </div>
                <div className=" w-full mt-10">
                    <CustomLineChart data={chartData}/>
                </div>
            </div>
    )
}
export default IncomeOverview;