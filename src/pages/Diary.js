import { useNavigate, useParams } from "react-router-dom";
import Header from "../component/Header";
import Button from "../component/Button";
import useDiary from "../hook/useDiary";
import { getFormattedDate } from "../util";
import Viewer from "../component/Viewer";

function Diary() {

    //상세 내용을 보려는 일기의 id값 가져오기
    const {id} = useParams(); //Home/7 방식 불러오기->useParams 선언->객체형태의 {id:'3'}로 저장
    // console.log(id);
    const data = useDiary(id); //사용자가 내용을 보기위해 클릭한 일기 객체

    const navigate = useNavigate();

    //뒤로가기 버튼 이벤트 핸들러
    function goBack() { //취소버튼->뒤로가기
        navigate(-1);
    }

    //수정하기 버튼 이벤트 핸들러
    function goEdit() {
        navigate(`/edit/${id}`);
    }

    if(data) { //data의 존재여부 확인->undifined->false
        const {date, emotionId, content} = data; //data.date, data.emotionId, data.content
        const title = `${getFormattedDate(new Date(Number(date)))} 기록`;
        return (
            <div>
                <Header title={title} 
                    leftChild={<Button text={"◀ 뒤로가기"} onClick={goBack} />}
                    rightChild={<Button text={"수정하기"} onClick={goEdit} />} />
                <Viewer emotionId={emotionId} content={content} />    
            </div>
        );
    } else {
        return <div>일기를 불러오는 중입니다 ...</div>;
    }        
    
}

export default Diary;