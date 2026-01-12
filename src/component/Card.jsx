

const Card = ({issue,data,setData}) => {

    const handleClick =() =>{
        console.log("Card clicked")

        const currentData = data.find((elem) => elem.ticketId== issue.ticketId);
                if(currentData.status == "Pending"){
                    currentData.status = "Submitted";
                } else if (currentData.status == "Submitted"){
                    currentData.status = "Reviewed";
                }

        const resData =data.filter((elem) => elem.ticketId != issue.ticketId);

        console.log({currentData,resData});
        setData([currentData,...resData]);
    };
    return (
          <div className="shadow-md rounded-md cursor-pointer bg-slate-100 p-4" onClick={handleClick}>
                    <div>
                        <img src={issue.userImg} title={issue.requestedBy} alt={issue.requestedBy} 
                        className="h-[80px] w-[80px] rounded-full"/>
                        <h2 className="font-semibold text-lg">{issue.requestedBy} </h2>
                    </div>
                    <div className="flex justify-between">
                        <h2 className="font-bold text-[26px]"> {issue.subject}</h2>
                        <div>
                            <span className={`font-semibold py-1 px-2 shadow rounded mr-2 ${issue.priority =="high"?
                             "text-red-500 bg-red-100 ":                  issue.priority == "medium"? 
                             "text-yellow-500 bg-yellow-100": "text-green-500 bg-green-100 "}`}>{issue.priority}</span>
                            <span className={`font-semibold py-1 px-2 shadow rounded mr-2 ${issue.status =="Pending"?
                             "text-red-500 bg-red-100": issue.status =="Submitted"?
                             "text-red-500 bg-red-100":   "text-green-500 bg-green-100"
                            }`}>{issue.status}</span>
                        </div>
                    </div>
                    <p className="text-[17px] text-slate-700">{issue.description}</p>
                </div>
    );
};

export default Card;