import "./Editor.css";

function Editor() {
    return (
        <div className="Editor">
            <div className="editor_section">
                <h4>오늘의 날짜 출력</h4>
            </div>
            <div className="editor_section">
                <h4>오늘의 감정 이미지 선택</h4>
            </div>
            <div className="editor_section">
                <h4>오늘의 일기 쓰는 곳</h4>
            </div>
            <div className="editor_section">
                <h4>작성완료 버튼, 취소 버튼</h4>
            </div>
        </div>
    );
}

export default Editor;