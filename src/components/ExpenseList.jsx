import {Download, LoaderCircle, Mail} from "lucide-react";
import moment from 'moment';
import { useState } from "react";
import TransactionInfoCard from "./TransactioninfoCard";

const ExpenseList = ({transactions, onDelete,onDownload,onEmail}) => {   
    const[loading , setLoading] = useState( false);

    const handleEmail=async()=>{
        setLoading(true);
        try{
            await onEmail();
        }
        finally{
            setLoading(false);
        }
    }

    const handleDownload=async()=>{
        setLoading(true);
        try{
            await onDownload();
        }
        finally{
            setLoading(false);
        }
    }
    return (
        <div className ="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg">Expense Sources</h5>
                 <div className="flex items-center justify-end gap-2">
                    <button className="card-btn flex items-center gap-2" disabled={loading} onClick={handleEmail}>

                        {loading?(
                            <>
                            <LoaderCircle  className="w-4 h-4 animate-spin"/>
                            Emailing...
                            </> ):(
                                <>
                                <Mail size={15}  className=" text-purple-500" />
                                Email
                                </>
                            )}
                        
                    </button>
                    <button  className="card-btn flex items-center gap-2" disabled={loading} onClick={handleDownload}>
                        {loading?(
                            <>
                            <LoaderCircle  className="w-4 h-4 animate-spin"/>
                            Downloading...
                            </> ):(
                                <>
                                <Download size={15} className="text-purple-500" />Download  
                                </>
                            )}
                         
                       </button>
                 </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
                {/* display the Expenses*/}
                {transactions?.map((expense) => (
                    <TransactionInfoCard
                    key={expense.id}
                    title={expense.name}
                    icon={expense.icon}
                    date={moment(expense.date).format( 'DD MM YYYY')}
                    amount={expense.amount}
                    type="expense"
                    onDelete={() => onDelete(expense.id)}
                    />
                ))}
            </div>
        </div>
    )
}


export default ExpenseList; 