import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import New from './pages/New';
import Diary from './pages/Diary';
import Edit from './pages/Edit';
import React, { useEffect, useReducer, useRef, useState } from 'react';

function reducer(state, action) { //실제 상태변화 코드 호출 함수, state->기존 일기 리스트
  switch (action.type) {
    case "CREATE":
      return [action.data, ...state]; //기존 일기 리스트에 새 일기 객체 맨 앞에 추가하기
    
    case "UPDATE": { //향상된 for문-> for(배열 요소 한개를 받아주는 데이터 타입과 변수 이름 : 배열 이름) -> for(item : state)
      return state.map((item)=>
        item.id === action.data.id ? {...action.data} : item        
      ); //수정한 일기 객체로 교환한 일기 리스트를 새로 만들어서 반환  
    }      

    case "DELETE": { //일기 리스트에서 일기의 id와 삭제하려는 일기의 id가 같은 일기객체를 제외한 일기 리스트를 반환      
      return state.filter((item)=> //filter->조건에 맞는 아이템들만 선택하여 배열로 반환
        String(item.id) !== String(action.data.targetId)
      );
    }

    case "INIT":
      return action.data;
      
    default: 
      return state;
      
  }  
}

const mockData = [
    {
      id:"mock1",
      date:new Date().getTime() - 1, //최근글
      content: "mock1",
      emotionId:1
    },
    {
      id:"mock2",
      date:new Date().getTime() - 2, //그 다음글
      content: "mock2",
      emotionId:2
    },
    {
      id:"mock3",
      date:new Date().getTime() - 3, //제일 오래된 글
      content: "mock3",
      emotionId:3
    }
  ]

export const DiaryStateContext = React.createContext(); //컨텍스트 선언->컴포넌트의 외부에 선언!!
export const DiaryDispatchContext = React.createContext();

function App() {

  const [data, dispatch] = useReducer(reducer, []);
  const idRef = useRef(0); //일기의 id값
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  

  useEffect(()=>{
    dispatch({
      type:"INIT",
      data:mockData //더미 일기 리스트
    });
    setIsDataLoaded(true);
  },[]); //의존성배열 []->마운트 될때 실행

  //새 일기 생성 함수
  function onCreate(date, content, emotionId) {
    dispatch({
      type : "CREATE",
      data : {
        id:idRef.current,
        date:new Date(date).getTime(),
        emotionId,
        content
      }
    });
    idRef.current = idRef.current + 1; //새 일기 객체가 만들어진 후 id값 1증가
  }

  //기존 일기 수정 함수
  function onUpdate(targetId, date, content, emotionId) {
    dispatch({
      type : "CREATE",
      data : {
        id:targetId,
        date:new Date(date).getTime(),
        emotionId,
        content
      }
    });
  }

  //기존 일기 삭제 함수
  function onDelete(targetId) {    
    dispatch({
      type : "DELETE",
      data : {
        targetId //삭제할 일기의 id값만 전송
      }
    });
  }

  if(!isDataLoaded) {
      return <div>데이터를 불러오는 중입니다...</div>
  } else {
    return (
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider value={
          {
            onCreate, onUpdate, onDelete
          }
        } >
          <div className="App">
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/new' element={<New />} />
              <Route path='/diary/:id' element={<Diary />} />
              <Route path='/edit/:id' element={<Edit />} />
            </Routes>     
          </div>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
  );
  }  
}

export default App;
