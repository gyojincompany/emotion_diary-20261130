import emotion1 from './img/emotion1.png';
import emotion2 from './img/emotion2.png';
import emotion3 from './img/emotion3.png';
import emotion4 from './img/emotion4.png';
import emotion5 from './img/emotion5.png';


export function getEmotionImgById(emotionId) {
    const targetEmotionId = String(emotionId); //숫자로 들어오는 경우->문자열로 변환

    switch(targetEmotionId) {
        case "1":
            return emotion1;
        case "2":
            return emotion2;
        case "3":
            return emotion3;    
        case "4":
            return emotion4;
        case "5":
            return emotion5;
        default:
            return null;    
    }
};

export function getFormattedDate(targetDate) {

    let year = targetDate.getFullYear();
    let month = targetDate.getMonth() + 1;
    let date = targetDate.getDate();

    if (month < 10) {
        month = `0${month}`;
    }

    if (date < 10) {
        date = `0${date}`;
    }

    return `${year}-${month}-${date}`;
};

//5개의 감정 이미지 객체를 정의 -> 감정 이미지 리스트 정의 -> 함수 x
export const emotionList = 
    [
        {
            id : 1,
            name : "완전 좋음",
            img : getEmotionImgById(1)
        },
        {
            id : 2,
            name : "좋음",
            img : getEmotionImgById(2)
        },
        {
            id : 3,
            name : "그럭 저럭",
            img : getEmotionImgById(3)
        },
        {
            id : 4,
            name : "나쁨",
            img : getEmotionImgById(4)
        },
        {
            id : 5,
            name : "끔찍한",
            img : getEmotionImgById(5)
        }
    ]


//날짜를 넣으면 해당 날짜의 월의 시작일(0시)과 끝나는 일(11시59분59초)을 만들어서 반환해주는 함수
export function getMonthRangeByDate(date) {
    const beginTimeStamp = new Date(date.getFullYear(), date.getMonth(), 1).getTime(); 
    //해당 날짜의 월의 시작날짜(ex:12월->12월1일 0시)
    const endTimeStamp = new Date(date.getFullYear(), date.getMonth()+1, 0,23,59,59).getTime(); 
    //해당 날짜의 월의 마지막날짜(ex:12월->12월31일 11시59분59초)

    return {beginTimeStamp, endTimeStamp};
}
