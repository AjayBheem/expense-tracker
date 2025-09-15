import { Component } from "react";
import {PieChart,Pie,Cell,Legend,Tooltip,ResponsiveContainer} from "recharts";

class TransactionChart extends Component{
    render(){
        const {transactions}=this.props;
        const totalIncome=transactions.filter((txn)=>txn.type==="income").reduce((sum,txn)=>sum+Number(txn.amount),0);
        const totalExpenses=transactions.filter((txn)=>txn.type==="expenses").reduce((sum,txn)=>sum+Number(txn.amount),0);

        const data=[
            {name: "Income",value:totalIncome},
            {name: "Expenses",value: totalExpenses}
        ];

        const COLORS = ['#009688', '#f44336'];

        return(
            <div>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie 
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                         >
                        {data.map((entry,index)=>(
                            <Cell key={`cell-${index}`} fill={COLORS[index]}/>
                        ))}
                        </Pie>
                        <Tooltip/>
                        <Legend/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        )

    }
    
}
export default TransactionChart