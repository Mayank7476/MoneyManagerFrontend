import CustomPieChart from "./CustomPieChart";
import { addThousandsSeparator } from "../util/util";
const FinanceOverview = ({totalBalance, totalIncome, totalExpense}) => {
    const COLORS = ["#591688", "#a0090e", "#016630"];

    const balanceData = [
        {name: "Total Balance", amount: totalBalance},
        {name: "Total Expenses", amount: totalExpense },
        {name: "Total Income", amount: totalIncome },
    ];
    return(
        <div className="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg">Finance Overview</h5>
            </div>
            <CustomPieChart
            data={balanceData}
            label="Total Balance"
            totalAmount={`${addThousandsSeparator(totalBalance)}`}
            colors={COLORS}
            showTextAnchor
            />
        </div>
    )
}

export default FinanceOverview;