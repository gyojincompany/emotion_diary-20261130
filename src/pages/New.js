import { useNavigate } from "react-router-dom";
import Button from "../component/Button";
import Header from "../component/Header";
import Editor from "../component/Editor";
import { useContext } from "react";
import { DiaryDispatchContext } from "../App";

function New() {

    const navigate = useNavigate();
    const { onCreate } = useContext(DiaryDispatchContext);

    //뒤로가기 버튼 이벤트 핸들러
    function goBack() { //취소버튼->뒤로가기
        navigate(-1);
    };

    //context에서 받아온 onCreate에 state를 싣고 호출
    function onSubmit(data) { //data->Editor가 보내준 새로 쓴 일기 객체        
        onCreate(data.date, data.content, data.emotionId);
        navigate("/", {replace: true}); // replace:true-> 뒤로가기 못하게 막기
    }

    return (
        <div>
            <Header title={"새 일기 쓰기"} leftChild={<Button text={"◀ 뒤로 가기"} onClick={goBack} />} /> 
            <Editor onSubmit={onSubmit} />
        </div>
    );
}

export default New;