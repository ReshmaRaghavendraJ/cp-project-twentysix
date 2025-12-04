import Home from './Components/Home';
import About from './Components/About';
import Register from './Components/Register';
import Login from './Components/Login';
import Contact from './Components/Contact';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import {ToastContainer} from 'react-toastify';
import Admindashboard from './Components/Admindashboard';
import Addcity from './Components/Addcity';
import Addcategory from './Components/Addcategory';
import Adddepartments from './Components/Adddepartments';
import Addgovtofficials from './Components/Addgovtofficials';
import Userdashboard from './Components/Userdashboard';
import Viewappliedpension from './Components/Viewappliedpension';
import Approvepension from './Components/Approvepension';
import Sendemailnotify from './Components/Sendemailnotify';
import UpdateStatus from './Components/Updaterenewalstatus';
import Updatepassword from './Components/Updatepassword';
import Govtofficialdashboard from './Components/Govtofficialdashboard';
import Registerpension from './Components/Registerpension';
import Viewpensionstatus from './Components/Viewpensionstatus';
import Updatepaswd from './Components/Updatepaswd';
import Addpension from './Components/Addpension';
import Uploadrenewals from './Components/Uploadrenewals';
import Updaterenewalstatus from './Components/Updaterenewalstatus';
import Viewrenewalstatus from './Components/Viewrenewalstatus';
import Viewallappliedpension from './Components/Viewallappliedpension';
import Viewallrenewalpension from './Components/Viewallrenewalpension';


export default function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Register" element={<Register/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Contact" element={<Contact/>}/>

    
          <Route path="Admindashboard" element={<Admindashboard/>}>
          <Route path="Addcity" element={<Addcity/>}/>
          <Route path="Addcategory" element={<Addcategory/>}/>
          <Route path="Adddepartments" element={<Adddepartments/>}/>
          <Route path="Addgovtofficials" element={<Addgovtofficials/>}/>
          <Route path="Addpension" element={<Addpension/>}/>
          <Route path="Viewallappliedpension" element={<Viewallappliedpension/>}/>
          <Route path="Viewallrenewalpension" element={<Viewallrenewalpension/>}/>
        </Route>

         <Route path="Govtofficialdashboard" element={<Govtofficialdashboard/>}>
        <Route path="Viewappliedpension" element={<Viewappliedpension/>}/>
         <Route path="Approvepension" element={<Approvepension/>}/>
          <Route path="Sendemailnotify" element={<Sendemailnotify/>}/>
           <Route path="Updaterenewalstatus" element={<Updaterenewalstatus/>}/>
            <Route path="Updatepassword" element={<Updatepassword/>}/>
        </Route>

        <Route path="Userdashboard" element={<Userdashboard/>}>
        <Route path="Registerpension" element={<Registerpension/>}/>
         <Route path="Viewpensionstatus" element={<Viewpensionstatus/>}/>
         <Route path="Uploadrenewals" element={<Uploadrenewals/>}/>
            <Route path="Viewrenewalstatus" element={<Viewrenewalstatus/>}/>
           <Route path="Updatepaswd" element={<Updatepaswd/>}/>
        </Route>
      </Routes>
    </Router>
       <ToastContainer/>
    </>
  )
}
