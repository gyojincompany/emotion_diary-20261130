import { replace, useNavigate, useParams } from "react-router-dom";
import useDiary from "../hook/useDiary";
import Header from "../component/Header";
import Button from "../component/Button";
import { useContext } from "react";
import { DiaryDispatchContext } from "../App";
import Editor from "../component/Editor";

function Edit() {

    const {id} = useParams(); //사용자가 클릭한 수정하고자 하는 일기의 id
    const data = useDiary(id); //id를 인수로 넣어주면 해당 일기 객체를 가져와서 반환하는 커스텀 훅
    const navigate = useNavigate();
    const {onUpdate, onDelete} = useContext(DiaryDispatchContext);

    //삭제하기 버튼 이벤트 핸들러
    function onClickDelete() {
        if(window.confirm("일기를 삭제할까요? 다시 복구되지 않습니다")) { //확인->true가 반환, 취소->false            
            navigate("/", {replace:true});
            onDelete(id);
        }
    }

    //뒤로가기 버튼 이벤트 핸들러
    function goBack() { //취소버튼->뒤로가기
        navigate(-1);
    };

    function onSubmit(data) { //data->수정된 내용이 들어있는 일기 객체
        //targetId, date, content, emotionId
        if (window.confirm("일기를 수정할까요?")) {
            onUpdate(data.id, data.date, data.content, data.emotionId);
            navigate("/" ,{replace:true});
        }
        
    }

    if(data) {//data가 존재하면
        //일기 수정 페이지
        return (
            <div>
                <Header title={"일기 수정하기"} 
                    leftChild={<Button text={"◀ 뒤로가기"} onClick={goBack} />} 
                    rightChild={<Button text={"삭제하기"} type={"negative"} onClick={onClickDelete} />}
                />
                <Editor initData={data} onSubmit={onSubmit} />
            </div>
        );

    } else { //data가 존재하지 않으면
        return <div>일기를 불러오고 있습니다...</div>
    }
    
}

export default Edit;