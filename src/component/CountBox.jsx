import React from 'react';
import Container from './Container';

const CountBox = ({data}) => {
    // console.log(data);

    const PendingData = data.filter((element) =>element.status=="Pending")
    const SubmittedData= data.filter((element) => element.status =="Submitted")
    const ReviewedData = data.filter((element) =>element.status =="Reviewed")

   
    // console.log({PendingData,SubmittedData})
    
    return (
        <div>
                             {/*   Box section  main */}
      <Container>
        <div className="grid grid-cols-3 gap-[20px] my-[50px]">

          <div className="h-[250px] rounded-md p-7 text-white bg-gray-600 flex  flex-col items-center justify-center">
            <h2 className="font-bold text-[35px]">Pending</h2>
            <p className="font-semibold text-[22px]">{PendingData.length}</p>
          </div>

           <div className="h-[250px] rounded-md p-7 text-white bg-purple-500 flex flex-col items-center justify-center">
            <h2 className="font-bold text-[35px]">Submitted</h2>
            <p className="font-semibold text-[26px]">{SubmittedData.length}</p>
          </div>

           <div className="h-[250px] rounded-md p-7 text-white bg-teal-600 flex flex-col items-center justify-center">
            <h2 className="font-bold text-[35px]">Reviewed</h2>
            <p className="font-semibold text-[22px]">{ReviewedData.length}</p>
          </div>
        </div>
      </Container>
        </div>
    );
};

export default CountBox;