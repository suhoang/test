import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Home from './pages/Home';
import MyRecord from './pages/MyRecord';
import Records from './pages/Records';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/records' element={<Records />} />
        <Route path='/my-record' element={<MyRecord />} />
      </Routes>
    </Router>
  );
};

export default App;
