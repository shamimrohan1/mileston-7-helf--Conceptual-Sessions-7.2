import  { use, useState } from 'react';
import CountBox from './CountBox';
import TogglesBtns from './TogglesBtns';
import Container from './Container';
import Card from './Card';




const IssuesManagment = ( {fetchPromise}) => {
    const [toggleStatus, setToggleStatus] = useState("All");
    const initialData = use(fetchPromise);
//   console.log(toggleStatus);
   const[data,setData]= useState(initialData);


  const filteredData = toggleStatus =="All"? data : data.filter((element) => element.status == toggleStatus);

// console.log({toggleStatus,data})
console.log(toggleStatus,filteredData)
   
    return (
        <div>
                {/* Box */}
        <CountBox data={data}/>
        
       {/* toggle buttons */}
      <TogglesBtns toggleStatus={toggleStatus}
      setToggleStatus={setToggleStatus}/>

      {/* Cards */}
      <Container>
        <div className="grid grid-cols-3 gap-[12px]">
            {filteredData.map((issue,ind) =>{ 
                // console.log(issue);
                return<Card key={ind} issue={issue} data={data} setData={setData} />
            })};
        </div>
        </Container>
        </div>
    );
};

export default IssuesManagment;