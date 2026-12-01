import { useEffect, useState } from "react";
import "./Editor.css";
import { emotionList, getFormattedDate } from "../util";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import EmotionItem from "./EmotionItem";

function Editor({initData, onSubmit}) {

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

    //클릭하여 감정 이미지 변경->id값->state의 emotionId값으로 대입시키는 이벤트 핸들러 
    function handleChangeEmotion(emotionId) { //사용자가 클릭한 감정이미지의 번호가 인수로 입력->emotionId
        // console.log(emotionId);
        setState(
            {                   
                ...state,
                emotionId
            }    
        );
    }

    //작성완료 버튼 클릭시 호출되는 이벤트 핸들러->새로 만들어진 일기 객체(state)를 제출
    function handleSubmit() {
        onSubmit(state); //새 일기 객체 제출
    }

    //취소버튼 클릭시 호출되는 이벤트 핸들러->웹 브라우저의 뒤로가기 버튼과 동일한 기능 구현
    function handleOnGoBack() {
        navigate(-1); //한 페이지 뒤로가기
    }

    useEffect(()=> {
        if(initData) {
            setState({
                ...initData,
                date: getFormattedDate(new Date(parseInt(initData.date)))
            }
            )
        };

    }, [initData]);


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
                        <EmotionItem key={item.id} {...item} onClick={handleChangeEmotion} isSelected={item.id === state.emotionId} />                    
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