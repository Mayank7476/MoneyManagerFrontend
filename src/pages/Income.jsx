import Dashboard from "../components/Dashboard.jsx";
import IncomeList from "../components/IncomeList.jsx";
import {useUser} from "../hooks/useUser.jsx";
import {useState,useEffect} from"react";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoint.js";
import { Plus } from "lucide-react";
import Modal from "../components/Modal.jsx"
import {toast} from "react-hot-toast"
import AddIncomeForm from "../components/AddIncomeForm.jsx";
import DeleteAlert from "../components/DeleteAlert.jsx";
import IncomeOverview from "../components/IncomeOverview.jsx";

const Income = () => { 
    useUser();
    const [incomeData,setIncomeData ]= useState([]);
    const[categories , setCategories] = useState([]);
    const[loading , setLoading] = useState( false);

    const [openAddIncomeModal , setOpenAddIncomeModal] = useState(false);
    const [openDeleteAlert , setOpenDeleteAlert] = useState({
        show: false,
        data: null,
    });


    
//fetch income detail
    const fetchIncomeDetails = async() => {
        if (loading) return;

        setLoading(true);

        try{
            const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_INCOME);
            if(response.status == 200) {
                console.log("income data",response.data);
                
                setIncomeData(response.data);
            }
        }catch(error) {
            console.error('Failed to fetch income details:' , error);
            toast.error(error.response?.data?.message || error.message);

        }finally {
            setLoading(false);
            
        }
    }

    //fetch Category for income
    const fetchIncomeCategories=async()=>{
         try {
            const response=await axiosConfig.get(API_ENDPOINTS.CATIGORY_BY_TYPE("income"));
            if(response.status===200){
                console.log("Income categories",response.data);
                setCategories(response.data);
            }
        } catch (error) {
            console.log("FAiled to fetch the income category:",error);
            toast.error(error.data?.message||"Failed to fetch the income category")
            
         }
    }

    //save the income details
    const handleAddIncome = async (income) => {
        const { name, amount, date, icon, categoryId } = income;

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
                const response=await axiosConfig.post(API_ENDPOINTS.ADD_INCOME,{
                    name,
                    amount:Number(amount),
                    date,
                    icon,
                    categoryId,
                })
                if(response.status===201){
                    setOpenAddIncomeModal(false);
                    toast.success("Income added successfully");
                    fetchIncomeDetails();
                    fetchIncomeCategories();
                }
            } catch (error) {
                console.log('Error adding income',error);
                toast.error(error.response?.data?.message||"Failed to adding income");
                
            }
    };

    //delete income details
    const deleteIncome = async (id) => {
    
    try {
        await axiosConfig.delete(API_ENDPOINTS.DELETE_INCOME(id));
        setOpenDeleteAlert({ show: false, data: null });
        toast.success("Income deleted successfully");
        fetchIncomeDetails();
    } catch (error) {
        console.log("Error deleting income", error);
        toast.error(error.response?.data?.message || "Failed to delete income");
        }
        
    };

    const handleDownloadIncomeDetails=async ()=>{
        try{
            const response=await axiosConfig.get(API_ENDPOINTS.INCOME_EXCEL_DOWNLOAD,{responseType:"blob"});
            let filename = "income_details.xlsx";
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", filename);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(url);
            toast.success("Download Income  Details successfully");

        }catch(error){
            console.error("error downloading the income details",error);
            toast.error(error.response?.data?.message||"failed to Download");
        }
        
    }

    const handleEmailIncomeDetails=async()=>{
        try {
           const response=await axiosConfig.get(API_ENDPOINTS.EMAIL_INCOME);
           if(response.status===200){
            toast.success("Income deatils emailed successfully");
           }
        } catch (error) {
            console.error("error emailing the income details",error);
            toast.error(error.response?.data?.message||"failed to email");
        }
        
    }



    useEffect(() => {
        fetchIncomeDetails();
        fetchIncomeCategories();
    }, []);

    return(
        <Dashboard activeMenu="Income">
            <div className="my-5 mx-auto">
                <div className="grid grid-cols-1 gap-6">
                    <div>
                        {/* overview for income with line char */}

                        
                        <IncomeOverview  transactions={incomeData} onAddIncome={()=>setOpenAddIncomeModal(true)}/>
                    </div>
                    <IncomeList
                     transactions={incomeData}
                     onDelete={(id) => setOpenDeleteAlert({show:true,data:id})}
                     onDownload={handleDownloadIncomeDetails}
                     onEmail={handleEmailIncomeDetails}
                     />

                     {/* Add Income Modal */}
                        <Modal
                            isOpen={openAddIncomeModal}
                            onClose={()  => setOpenAddIncomeModal( false)}
                            title="Add Income"
                        >   
                        <AddIncomeForm
                            onAddIncome={(income)=>handleAddIncome(income)}
                            categories={categories}
                        />
                        
                        </Modal>

                        {/* Delete Income Modal */}
                        <Modal
                            isOpen={openDeleteAlert.show}
                            onClose={() => setOpenDeleteAlert({ show: false, data: null })}
                            title="Delete Income"
                        >
                            <DeleteAlert
                                content="Are you sure want to delete this income details?"
                                onDelete={()=>deleteIncome(openDeleteAlert.data)}
                            />
                        </Modal>


                </div>
            </div>
        </Dashboard>
    )
}

export default Income; 