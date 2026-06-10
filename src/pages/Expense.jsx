import Dashboard from "../components/Dashboard.jsx";
import ExpenseList from "../components/ExpenseList.jsx";
import {useUser} from "../hooks/useUser.jsx";
import {useState,useEffect} from"react";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoint.js";
import { Plus } from "lucide-react";
import Modal from "../components/Modal.jsx"
import {toast} from "react-hot-toast"
import AddExpenseForm from "../components/AddExpenseForm.jsx";
import DeleteAlert from "../components/DeleteAlert.jsx";
import ExpenseOverview from "../components/ExpenseOverview.jsx";

const Expense = () => { 
    useUser();
    const [expenseData,setExpenseData ]= useState([]);
    const[categories , setCategories] = useState([]);
    const[loading , setLoading] = useState( false);

    const [openAddExpenseModal , setOpenAddExpenseModal] = useState(false);
    const [openDeleteAlert , setOpenDeleteAlert] = useState({
        show: false,
        data: null,
    });


    
//fetch Expense detail
    const fetchExpenseDetails = async() => {
        if (loading) return;

        setLoading(true);

        try{
            const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_EXPENSE);
            if(response.status == 200) {
                console.log("Expense data",response.data);
                
                setExpenseData(response.data);
            }
        }catch(error) {
            console.error('Failed to fetch Expense details:' , error);
            toast.error(error.response?.data?.message || error.message);

        }finally {
            setLoading(false);
            
        }
    }

    //fetch Category for Expense
    const fetchExpenseCategories=async()=>{
         try {
            const response=await axiosConfig.get(API_ENDPOINTS.CATIGORY_BY_TYPE("expense"));
            if(response.status===200){
                console.log("Expense categories",response.data);
                setCategories(response.data);
            }
        } catch (error) {
            console.log("FAiled to fetch the Expense category:",error);
            toast.error(error.data?.message||"Failed to fetch the Expense category")
            
         }
    }

    //save the Expense details
    const handleAddExpense = async (expense) => {
        const { name, amount, date, icon, categoryId } = expense;

          //validation
            if (!name.trim()) {
            toast.error("Please enter a name");
            return;
            }

            if (!amount || isNaN(amount) || Number(amount) <= 0) {
                toast.error("Amount should be a valid number greater than 0");
                return;
            }

            if (!date) {
                toast.error("please selectthe date");
            }

            const today=new Date().toISOString().split('T')[0];
            if(date>today){
                toast.error("Date cannot be in future");
                return ;
            }
            if(!categoryId){
                toast.error("Please select the category");
                return;
            }
            try {
                const response=await axiosConfig.post(API_ENDPOINTS.ADD_EXPENSE,{
                    name,
                    amount:Number(amount),
                    date,
                    icon,
                    categoryId,
                })
                if(response.status===201){
                    setOpenAddExpenseModal(false);
                    toast.success("Expense added successfully");
                    fetchExpenseDetails();
                    fetchExpenseCategories();
                }
            } catch (error) {
                console.log('Error adding Expense',error);
                toast.error(error.response?.data?.message||"Failed to adding Expense");
                
            }
    };

    //delete Expense details
    const deleteExpense = async (id) => {
    
    try {
        await axiosConfig.delete(API_ENDPOINTS.DELETE_EXPENSE(id));
        setOpenDeleteAlert({ show: false, data: null });
        toast.success("Expense deleted successfully");
        fetchExpenseDetails();
    } catch (error) {
        console.log("Error deleting Expense", error);
        toast.error(error.response?.data?.message || "Failed to delete Expense");
        }
        
    };

    const handleDownloadExpenseDetails=async ()=>{
        try{
            const response=await axiosConfig.get(API_ENDPOINTS.Expense_EXCEL_DOWNLOAD,{responseType:"blob"});
            let filename = "Expense_details.xlsx";
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", filename);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(url);
            toast.success("Download Expense  Details successfully");

        }catch(error){
            console.error("error downloading the Expense details",error);
            toast.error(error.response?.data?.message||"failed to Download");
        }
        
    }

    const handleEmailExpenseDetails=async()=>{
        try {
           const response=await axiosConfig.get(API_ENDPOINTS.EMAIL_EXPENSE);
           if(response.status===200){
            toast.success("Expense deatils emailed successfully");
           }
        } catch (error) {
            console.error("error emailing the Expense details",error);
            toast.error(error.response?.data?.message||"failed to email");
        }
        
    }



    useEffect(() => {
        fetchExpenseDetails();
        fetchExpenseCategories();
    }, []);

    return(
        <Dashboard activeMenu="Expense">
            <div className="my-5 mx-auto">
                <div className="grid grid-cols-1 gap-6">
                    <div>
                        {/* overview for Expense with line char */}

                        
                        <ExpenseOverview  transactions={expenseData} onAddExpense={()=>setOpenAddExpenseModal(true)}/>
                    </div>
                    <ExpenseList
                     transactions={expenseData}
                     onDelete={(id) => setOpenDeleteAlert({show:true,data:id})}
                     onDownload={handleDownloadExpenseDetails}
                     onEmail={handleEmailExpenseDetails}
                     />

                     {/* Add Expense Modal */}
                        <Modal
                            isOpen={openAddExpenseModal}
                            onClose={()  => setOpenAddExpenseModal( false)}
                            title="Add Expense"
                        >   
                        <AddExpenseForm
                            onAddExpense={(expense)=>handleAddExpense(expense)}
                            categories={categories}
                        />
                        
                        </Modal>

                        {/* Delete Expense Modal */}
                        <Modal
                            isOpen={openDeleteAlert.show}
                            onClose={() => setOpenDeleteAlert({ show: false, data: null })}
                            title="Delete Expense"
                        >
                            <DeleteAlert
                                content="Are you sure want to delete this Expense details?"
                                onDelete={()=>deleteExpense(openDeleteAlert.data)}
                            />
                        </Modal>


                </div>
            </div>
        </Dashboard>
    )
}

export default Expense; 