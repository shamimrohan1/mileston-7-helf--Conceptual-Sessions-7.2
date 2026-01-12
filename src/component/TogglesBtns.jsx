import React from 'react';
import Container from './Container';

const TogglesBtns = ({toggleStatus,setToggleStatus}) => {
    
    const btns =["All","Pending","Submitted","Reviewed"];
    //  console.log("length",btns.length);
    return (
        <div>
             <Container>
       <div className="text-right mb-[50px]">
            {btns.map((btn,ind) => {
                return(
                    <button className={`${ind==0 && "rounded-l-md"}
                     ${ind == btns.length -1 && "rounded-r-md"}
                     toggle-btn  
                     ${toggleStatus ==btn && "!bg-purple-500 !text-white"}
                     `}
                     onClick={() => setToggleStatus(btn)} 
                     >
                     {btn}  
                    </button>
                );
            })}

           {/* <button className={`rounded-l-md toggle-btn ${toggleStatus =="All" &&"!bg-purple-500 !text-white"}`} 
           onClick={() => setToggleStatus("All")}>All</button>
           <button className={`toggle-btn ${toggleStatus =="Pending" && "!bg-purple-500 !text-white"}`}
            onClick={() => setToggleStatus("Pending")}>Pending</button>
           <button className={`toggle-btn ${toggleStatus =="Submitted" && "!bg-purple-500 !text-white"}`} 
           onClick={() =>setToggleStatus("Submitted")}>Submitted</button>
           <button className={`rounded-r-md toggle-btn ${toggleStatus =="Reviewed" && "!bg-purple-500 !text-white"}`} 
           onClick={() => setToggleStatus("Reviewed")}>Reviewed</button> */}
         </div>
    </Container>
        </div>
    );
};

export default TogglesBtns;