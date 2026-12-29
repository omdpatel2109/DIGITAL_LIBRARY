const READING_STREAK_KEY = "booknest-reading-streak";
export interface ReadingStreakSummary {
    currentStreak: number;
    longestStreak: number;
    totalReadingDays: number;
    lastReadDate: string | null;
}

interface ReadingStreakData {
    readingDates: string[];
}

function getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    //Jan counted as 0 so 0+1 = 1 and convert into .padstart(2) => 01
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function getYesterdayDate(): string {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const year = yesterday.getFullYear();
    const month = String(yesterday.getMonth() + 1).padStart(2, "0");
    const day = String(yesterday.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

//get all reading dates saved in localStorage
function getStoredReadingDates(): string[] {
    if (typeof window === "undefined") return [];

    try{
        const stored = localStorage.getItem(READING_STREAK_KEY);
        if (!stored) return [];
        const data: ReadingStreakData = JSON.parse(stored);
        return Array.isArray(data.readingDates) //check that in array format or not to prevent different tpe of date format
            ? [...new Set(data.readingDates)] //set prevent duplicate data
                .filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)) //YYYY-MM-DD
                .sort()
            : [];
    }catch{
        return [];
    }
}

// Record one reading day Multiple updates on the same day count once
export function recordReadingDay(): ReadingStreakSummary {
    if(typeof window === "undefined"){
        return getReadingStreak();
    }

    const readingDates = getStoredReadingDates();
    const today = getTodayDate();
    //if readingDates not contain today date
    if(!readingDates.includes(today)){
        readingDates.push(today);
        readingDates.sort();
        localStorage.setItem(READING_STREAK_KEY, JSON.stringify({ readingDates }));
    }
    return calculateReadingStreak(readingDates);
}

// Calculate current and longest streak
function calculateReadingStreak(readingDates: string[]): ReadingStreakSummary {
    if(readingDates.length === 0){
        return {
            currentStreak: 0, longestStreak: 0, totalReadingDays: 0, lastReadDate: null,
        };
    }

    const today = getTodayDate();
    const yesterday = getYesterdayDate();
    const validDates = readingDates.filter((date) => date <= today).sort();

    if(validDates.length === 0){
        return {
            currentStreak: 0, longestStreak: 0, totalReadingDays: 0, lastReadDate: null,
        };
    }
    //count the longest streak
    let longestStreak = 1;
    let streak = 1;

    for(let i = 1; i < validDates.length; i++){
        const previousDate = new Date(`${validDates[i - 1]}T00:00:00`);
        const currentDate = new Date(`${validDates[i]}T00:00:00`);
        //count difference between today date and previous date
        const difference =
            (currentDate.getTime() - previousDate.getTime()) / (1000 * 60 * 60 * 24);

        if(difference === 1){
            streak++;
        }else{ //if diff>1 then streak reset to 1
            streak = 1;
        }
        longestStreak = Math.max(longestStreak, streak);
    }
    const lastReadDate = validDates[validDates.length - 1];

    // A streak remains active if the user read today or yesterday
    let currentStreak = 0;
    //user read book yesterday but it still remaining to read the book today so cant set the streak = 0 immedietly
    if(lastReadDate === today || lastReadDate === yesterday){
        currentStreak = 1;
        for(let i = validDates.length - 1; i > 0; i--){
            const currentDate = new Date(`${validDates[i]}T00:00:00`);
            const previousDate = new Date(`${validDates[i - 1]}T00:00:00`);

            const difference = (currentDate.getTime() - previousDate.getTime()) /(1000 * 60 * 60 * 24);

            if(difference === 1){
                currentStreak++;
            }else{
                break;
            }
        }
    }

    return { currentStreak, longestStreak, totalReadingDays: validDates.length, lastReadDate};
}

export function getReadingStreak(): ReadingStreakSummary {
    if(typeof window === "undefined"){
        return {
            currentStreak: 0,
            longestStreak: 0,
            totalReadingDays: 0,
            lastReadDate: null,
        };
    }

    return calculateReadingStreak(getStoredReadingDates());
}