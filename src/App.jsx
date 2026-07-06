import { BrowserRouter,Route,Routes } from 'react-router-dom';
import './App.css';
import Login from './Login';
import Create from './Create';
function App() {
  return (
    <div>
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Login/>}/>
                <Route path='/create' element={<Create/>} />
            </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;
