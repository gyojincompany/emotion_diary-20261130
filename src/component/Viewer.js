import { getEmotionImgById } from "../util";
import "./Viewer.css";

function Viewer({content, emotionId}) {
    return (
        <div className="Viewer">
            <section>
                <h4>오늘의 감정</h4>
                <div className={["emotion_img_wrpper", `emotion_img_wrapper_${emotionId}`].join(" ")} >
                    <img src={getEmotionImgById(emotionId)} />
                </div>
            </section>
            <section>
                <h4>오늘의 일기</h4>
                <div className="content_wrapper">
                    <p>{content}</p>
                </div>
            </section>
        </div>
    );
}

export default Viewer;