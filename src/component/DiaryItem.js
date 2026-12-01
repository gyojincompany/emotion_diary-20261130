import { useNavigate } from "react-router-dom";
import "./DiaryItem.css";
import { getEmotionImgById } from "../util";
import Button from "./Button";

function DiaryItem({id, emotionId, content, date}) {

    const navigate = useNavigate();

    //일기 아이템을 클릭하면 해당 일기의 상세내용을 보는 페이지로 이동하는 이벤트 핸들러
    function goDetail() {
        navigate(`/diary/${id}`);
    }

    //수정하기 버튼 클릭 시 일기수정화면 이동시키는 이벤트 핸들러
    function goEdit() {
        navigate(`/edit/${id}`);
    }

    return (
        <div className="DiaryItem">
            <div onClick={goDetail} className={["img section", `img_section_${emotionId}`].join(" ")} >
                <img alt={`emotion${emotionId}`} src={getEmotionImgById(emotionId)} />
            </div>
            <div onClick={goDetail} className="info_section" >
                <div className="date_wrapper">
                    {new Date(parseInt(date)).toLocaleDateString()}
                </div>
                <div className="content_wrapper">
                    {content.slice(0,25)}
                </div>
            </div>
            <div className="button_section">               
               <Button onClick={goEdit} text={"수정하기"} />
            </div>
        </div>
    );
}

export default DiaryItem;