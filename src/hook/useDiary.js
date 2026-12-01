//커스텀 훅->사용자 정의 훅
//id로 일기를 불러오고, 만약 id에 해당하는 일기가 존재하지 않으면 경고창 띄우고 Home으로 돌려보내는 기능의 훅

import { useContext, useEffect, useState } from "react";
import { DiaryStateContext } from "../App";
import { useNavigate } from "react-router-dom";

function useDiary(id) {

    const data = useContext(DiaryStateContext); //context에서 모든 일기 리스트 가져오기
    const navigate = useNavigate();
    const [diary, setDiary] = useState();

    useEffect(()=>{
        const matchDiary = data.find((item)=>(
            String(item.id) === String(id) //모든 일기 리스트에서 사용자가 클릭한 일기 가져오기
        ));
        
        if(matchDiary) { //사용자가 클릭한 id의 일기가 존재함
            setDiary(matchDiary);
        } else { //사용자가 클릭한 id의 일기가 존재하지 않음
            alert("선택하신 일기가 존재하지 않습니다.");
            navigate("/", {replace: true});
        }

    },[id, data]);

    return diary;
}

export default useDiary;