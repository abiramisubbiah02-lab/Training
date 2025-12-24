import logo from './logo.svg';
import './App.css';
import Class1 from './Components/Class1';
import Cardhover from './Components/Cardhover';
import Oddcard from './Components/Oddcard';
import Usercard from './Components/Props/Usercard';
import Disproduct from './Components/Props/Disproduct';
import Eligible from './Components/Props/Eligible';
import Passnum from './Components/Props/Passnum';
import UseStat from './Components/Props/Usestat';

import Countchar from './Components/Props/Countchar';
import Toggle from './Components/Props/Toggle';
import Form from './Components/Props/Form';
import UsStateTwo from './Components/Hooks/UsStateTwo';
import RemoveDub from './Components/Hooks/RemoveDub';
import Middle from './Components/Hooks/Middle';
import Forms1 from './Components/Hooks/Forms1';
import Forms2 from './Components/Hooks/Forms2';
import Temp from './Components/Props/Temp';
import Textcase from './Components/Props/Textcase';
import Fontsize from './Components/Props/Fontsize';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navv from './Components/Hooks/Navv';
import FizzBuzz from './Components/Hooks/FizzBuzz';
import Jokes from './Components/Hooks/Jokes';
import Rockpaper from './Components/Hooks/Rockpaper';
import SimpleForm from './Components/Hooks/SimpleForm';
import EventForm from './Components/Hooks/EventForm';
import Enquiry from './Components/Hooks/Enquiry';
import Contact from './Components/Hooks/Contact';
import Add from './Components/Hooks/Contact';
import Localstr from './Components/Hooks/Localstr';
import Salary from './Components/Hooks/Salary';
import Check from './Components/Hooks/Check';
import Checkvali from './Components/Hooks/Checkvali';
import Login from './Components/Hooks/Login';
import Otp from './Components/Hooks/Otp';
import Otp1 from './Components/Hooks/Otp1';
import Useeff from './Components/Hooks/Useeff';
import Useeffe from './Components/Hooks/Useeffe';
import { createContext, useContext } from 'react';
import Numadd from './Components/Hooks/Numadd';
import Todo from './Components/Hooks/Usereducer/Todo';
import Addcart from './Components/Hooks/Usereducer/Addcart';
import Quiz from './Components/Hooks/Usereducer/Quiz';
import Datashow from './Crud/Datashow';
import Ecart from './Crud/Ecart';

//export const langContext = createContext()
function App() {
  return (
    <div className="App">
      {/* <Class1/> */}
      {/* <Cardhover/> */}
      {/* <Oddcard/> */}
      {/* <Usercard/> */}
      {/* <Disproduct/> */}
      {/* <Eligible/> */}
      {/* <Passnum/> */}
      {/* <UseStat/> */}
     
      {/* <Countchar/> */}
      {/* <Toggle/> */}
      {/* <Form/> */}
      {/* <UsStateTwo/> */}
      {/* <RemoveDub/> */}
      {/* <Middle/> */}
      {/* <Forms1/> */}
      {/* <Forms2/> */}
      {/* <Temp/> */}
      {/* <Textcase/> */}
      {/* <Fontsize/> */}
      {/* <FizzBuzz/> */}
      {/* <Jokes/> */}
      {/* <Rockpaper/> */}
      {/* <SimpleForm/> */}
      {/* <EventForm/> */}
      {/* <Enquiry/> */}
      {/* <Contact/> */}
      {/* <Add/> */}
      {/* <Salary/> */}
      {/* <Check/> */}
      {/* <Checkvali/>
      <Login/> */}
      {/* <Useeff/>
      <Otp/>
      <Otp1/> */}
      {/* <Numadd/>
      <Useeffe/> */}
      <BrowserRouter>
      <Navv/>
      <Routes>
      {/* <Route path='/' element={<Cardhover/>}/>
      <Route path='/forms' element={<Forms2/>}/>
      <Route path='/addstorage' element={<Localstr />} />
       <Route path='/checks' element={<Checkvali />} />
       <Route path='/login' element={<Login />} />
       <Route path='/otp' element={<Otp />} />
       <Route path='/otpp' element={<Otp1 />} />
       <Route path='/useeff' element={<Useeff/>}/>
       <Route path='/useeffe' element={<Useeffe/>}/> */}
       {/* <Route path='/redu' element={<Todo/>}/>
       <Route path='/addcart' element={<Addcart/>}/>
       <Route path='/qui' element={<Quiz/>}/> */}
       <Route path='/data' element={<Datashow/>}/>
       <Route path='/ecart' element={<Ecart/>}/>
      </Routes>
</BrowserRouter>
</div>
  );
}

export default App;
