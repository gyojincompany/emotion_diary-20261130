import { useContext, useEffect, useState } from "react";
import Button from "../component/Button";
import Editor from "../component/Editor";
import Header from "../component/Header";
import { DiaryStateContext } from "../App";
import { getMonthRangeByDate } from "../util";
import DiaryList from "../component/DiaryList";

function Home() {
   
    const [pivotDate, setPivotDate] = useState(new Date()); //pivotDate는 초깃값이 오늘 날짜
    const data = useContext(DiaryStateContext); //data->일기 리스트
    //Home 컴포넌트가 속한 context 그룹이 DiaryStateContext에서 전달받은 data 값 가져오기
    
    
    //필터링한 일기를 저장할 state 선언
    const [filteredData, setFilteredData] = useState([]);
    //filterData->필터링된(해당 pivotDate에 해당하는 일기) 일기들

    useEffect(()=>{

        if(data.length >= 1) {
            const {beginTimeStamp, endTimeStamp} = getMonthRangeByDate(pivotDate);
            //사용자가 선택한 날짜(ex:2026년 11월)
            //beginTimeStamp : 11월1일 0시, endTimeStamp : 11월30일 11시59분59초
            setFilteredData(
                data.filter((item) =>
                beginTimeStamp <= item.date && item.date <= endTimeStamp)                
            );
            
        } else {
            setFilteredData([]); //출력할 일기 리스트가 없으므로 빈배열로 셋팅
        }
    }, [data, pivotDate]);

    //한달씩 증가 이벤트 핸들러
    function onIncreaseMonth() {
        setPivotDate(
            new Date(pivotDate.getFullYear(), pivotDate.getMonth()+1)
        );
    }

    //한달씩 감소 이벤트 핸들러
    function onDecreaseMonth() {
        setPivotDate(
            new Date(pivotDate.getFullYear(), pivotDate.getMonth()-1)
        );
    }

    // console.log(filteredData[0]);

    return (        
        <div>            
            <Header title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`} 
                leftChild={<Button text={"◀"} onClick={onDecreaseMonth} />} 
                rightChild={<Button text={"▶"} onClick={onIncreaseMonth} />} 
            />
            <DiaryList data={filteredData} />            
        </div>
    );
}

export default Home;