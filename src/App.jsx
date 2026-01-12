
import Footer from './component/Footer';
import Navbar from './component/Navbar';
import IssuesManagment from './component/IssuesManagment';
import { Suspense } from 'react';



const fetchIssues = async () =>{
  const result = await fetch("/Data.json");
  return result.json();
};


const App = () => {
  const fetchPromise = fetchIssues();
  
  return (
    <div>
      <Navbar/>

       
     
    <Suspense>
            <IssuesManagment fetchPromise={fetchPromise}/>
    </Suspense>
      <Footer/>
    </div>
  );
};

export default App;