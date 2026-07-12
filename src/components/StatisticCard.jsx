import "../styles/StatisticCard.css";

export default function StatisticCard (props) {
    return (
        <div className="statisticCard mt-3 text-white">
           <h1 className="num">{props.count}</h1>    
           <p className="text">{props.label}</p>
        </div>
    )
};