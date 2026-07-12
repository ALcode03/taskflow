import StatisticCard from "./StatisticCard";
import "../styles/Dashboard.css";

export default function Dashboard() {
    return(
        <div className="cards">
            
               <StatisticCard label="Total Projects" count={15} />  
               <StatisticCard label="Total Tasks" count={10} />
               <StatisticCard label="Completed Tasks" count={7} />
               <StatisticCard label="Pending Tasks" count={3} /> 
               <StatisticCard label="Team Members" count={5} />  
         </div>
    )
};