import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import New from './pages/New';
import Diary from './pages/Diary';
import Edit from './pages/Edit';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/new' element={<New />} />
        <Route path='/diary/:id' element={<Diary />} />
        <Route path='/edit' element={<Edit />} />
      </Routes>
      <div>
        <Link to={'/'}>홈으로 가기</Link><br />
        <Link to={'/new'}>새일기 쓰기로 가기</Link><br />
        <Link to={'/diary'}>일기내용으로 가기</Link><br />
        <Link to={'/edit'}>일기 수정으로 가기</Link>
      </div>
    </div>
  );
}

export default App;
