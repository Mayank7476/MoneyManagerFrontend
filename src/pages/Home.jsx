import Dashboard from "../components/Dashboard";
import {useUser} from "../hooks/useUser";
import InfoCard from "../components/Info";
import { WalletCards, Wallet, Coins } from "lucide-react";
import {addThousandsSeparator} from "../util/util";
import {useNavigate} from "react-router-dom";
import{useState,useEffect} from "react";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPOINTS } from "../util/apiEndpoint";
import RecentTransactions from "../components/RecentTransactions";
import Transactions from "../components/Transactions";
import FinanceOverview from "../components/FinanceOverview"


const Home = () =>{
    useUser();

    const navigate = useNavigate();
    const [dashboardData, setDashboardData] = useState(null);
    const[loading, setLoading] = useState(false);

    const fetchDashboardData = async () => {
        if (loading) return;

        setLoading(true);

        try{
            const response = await axiosConfig.get(API_ENDPOINTS.DASHBOARD_DATA);
            if (response.status === 200) {
                setDashboardData(response.data);
            }
        }catch (error) {
            console.error('Something went wrong while fetching dashboard data', error);
            toast.error('Something went wrong!');
        } finally{
            setLoading(false);
        }
    }

    useEffect(() =>{
        fetchDashboardData();
        return () => {};
    }, []);
    return(
        <div>
            <Dashboard activeMenu="Dashboard">
                <div className="my-5 mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <InfoCard
                        icon={<WalletCards />}
                        label="Total Balance"
                        value={addThousandsSeparator(dashboardData?.TotalBalance || 0)}
                        color="bg-purple-800"
                        />
                        <InfoCard
                        icon={<Wallet />}
                        label="Total Income"
                        value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
                        color="bg-purple-800"
                        />
                        <InfoCard
                        icon={<Coins />}
                        label="Total Expense"
                        value={addThousandsSeparator(dashboardData?.totalExpense || 0)}
                        color="bg-purple-800"
                        />
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        <RecentTransactions
                        transactions={dashboardData?.recentTransaction}
                        onMore={() => navigate("/expense")}
                        />

                        <FinanceOverview
                        totalBalance={dashboardData?.TotalBalance || 0}
                        totalIncome={dashboardData?.totalIncome || 0}
                        totalExpense={dashboardData?.totalExpense || 0}
                        />

                        <Transactions
                        transactions={dashboardData?.recent5Expenses || []}
                        onMore={() => navigate("/expense")}
                        type="expense"
                        title="Recent Expenses"
                        />

                        <Transactions
                        transactions={dashboardData?.recent5Income || []}
                        onMore={() => navigate("/income")}
                        type="income"
                        title="Recent Incomes"
                        />
                    </div>
                </div>
            </Dashboard>
        </div>
    )
}
export default Home;