import { useEffect, useState } from "react";
import Button from "./Button";
import "./DiaryList.css"
import { useNavigate } from "react-router-dom";
import DiaryItem from "./DiaryItem";

const sortOptionList = [
    {value:"latest", name:"최신순"},
    {value:"oldest", name:"오래된 순"},
];

function DiaryList({data}) { //일기들의 리스트를 만들어주는 컴포넌트, data->리스트로 만들어야할 일기객체 배열
    

    const [sortType, setSortType] = useState("latest"); //일기들의 정렬 타입을 state로 선언
    const navigate = useNavigate();
    const [sortedData, setSortedData] = useState([]); //정렬된 일기 리스트가 저장될 state 선언

    useEffect(()=>{ //data(일기) 또는 sortType(정렬 방식)이 변경되면 함수 실행
        function compare(a, b) { //a, b 일기 객체
            if(sortType === "latest") {
                return Number(b.date) - Number(a.date); //내림차순 정렬
            } else {
                return Number(a.date) - Number(b.date); //오름차순 정렬
            }            
        };
        const copyList = JSON.parse(JSON.stringify(data)); 
        //일기 배열과 같은 배열을 복사해서 복사본 생성->원본 배열 보호
        copyList.sort(compare);     
        setSortedData(copyList);
    },[data, sortType]);

    //정렬 옵션 선택창에서 메뉴를 변경했을때 실행되는 이벤트 핸들러
    function onChangeSortType(e) {
        setSortType(e.target.value);
    }

    //새 일기 쓰기 버튼 클릭시 새 일기쓰기 페이지로 이동하는 이벤트 핸들러
    function onClickNew() {
        navigate("/new"); //new 페이지로 이동
    }

    return (
        <div className="DiaryList">
            <div className="menu_wrapper">
                <div className="left_col">
                    <select onChange={onChangeSortType} value={sortType}>
                       {sortOptionList.map((item, idx)=>(
                            <option key={idx} value={item.value}>{item.name}</option>
                            )                    
                        )}
                    </select>
                </div>
                <div className="right_col">
                    <Button type={"positive"} text={"새 일기 쓰기"} onClick={onClickNew} />
                </div>
            </div>
            <div className="list_wrapper">
                {sortedData.map((item)=>(
                    <DiaryItem key={item.id} {...item} />
                ))}
            </div>
        </div>
    )
}

export default DiaryList;