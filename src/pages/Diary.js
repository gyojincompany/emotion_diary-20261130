import { useParams } from "react-router-dom";

function Diary() {

    const {id} = useParams(); //Home/7 방식 불러오기->useParams 선언->객체형태의 {id:'3'}로 저장
    console.log(id);

    return (
        <div>
            Diary 페이지 입니다.
            <h3>{id}번 일기</h3>
        </div>
    );
}

export default Diary;