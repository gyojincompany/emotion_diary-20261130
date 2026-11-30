import { useState } from "react";
import "./Editor.css";
import { emotionList, getFormattedDate } from "../util";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

function Editor({onSubmit}) {

    const navigate = useNavigate();

    //일기 셋트 (일기 객체)
    const [state, setState] = useState(
        {
            date : getFormattedDate(new Date()), //yyyy-mm-dd 형식으로 변환->오늘 날짜가 초깃값으로 출력
            emotionId : 3,
            content : ""
        }
    ); 

    //날짜 변경 이벤트 핸들러
    function handleChangeDate(e) {
        setState(
            {   
                ...state,
                date : e.target.value
            }    
        );
    }

    //일기 내용(content) 변경 이벤트 핸들러
    function handleChangeContent(e) {
        setState(
            {   
                ...state,
                content : e.target.value
            }    
        );
    }

    //작성완료 버튼 클릭시 호출되는 이벤트 핸들러->만들어진 일기 객체(state)를 제출
    function handleSubmit() {
        onSubmit(state);
    }

    //취소버튼 클릭시 호출되는 이벤트 핸들러->웹 브라우저의 뒤로가기 버튼과 동일한 기능 구현
    function handleOnGoBack() {
        navigate(-1); //한 페이지 뒤로가기
    }


    return (
        <div className="Editor">
            <div className="editor_section">
                <h4>오늘의 날짜</h4>
                <div className="input_wrapper">
                    <input type="date" value={state.date} onChange={handleChangeDate} />
                </div>
            </div>
            <div className="editor_section">
                <h4>오늘의 감정</h4>
                <div className="input_wrapper emotion_list_wrapper">
                    {emotionList.map((item)=>(
                            <img key={item.id} alt={`emotion${item.id}`} src={item.img} />
                        )
                    )}
                </div>
            </div>
            <div className="editor_section">
                <h4>오늘의 일기</h4>
                <div className="input_wrapper">
                    <textarea placeholder="오늘은 어땠나요?" value={state.content} onChange={handleChangeContent} />
                </div>
            </div>
            <div className="editor_section bottom_section">
                <Button text={"취소하기"} onClick={handleOnGoBack} />
                <Button text={"작성 완료"} type={"positive"} onClick={handleSubmit} />
            </div>
        </div>
    );
}

export default Editor;