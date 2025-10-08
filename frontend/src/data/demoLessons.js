// Demo lesson data for development and testing
// In production, this data would come from Salesforce
import { loadLessonsForLevel } from './lessonLoader';

export const demoLessons = {
  N5: {
    1: {
      id: 1,
      title: "Basic Greetings",
      description: "Learn essential Japanese greetings and polite expressions",
      sentences: [
        {
          id: 1,
          audio: "/audio/n5/lesson1/sentence1.mp3",
          transcript: "はじめまして、ますだです。",
          translation: "Rất vui được gặp bạn, tôi là mazuda",
          romaji: "hazimemashite, masudadesu",
        },
        {
          id: 2,
          audio: "/audio/n5/lesson1/sentence1.mp3",
          transcript: "まつださんですね。",
          translation: "Matsuda sàn nhỉ",
          romaji: "matsudasandesune",
        }
        // {
        //   id: 3,
        //   audio: "/audio/n5/lesson1/sentence3.mp3",
        //   transcript: "すみません",
        //   translation: "Excuse me",
        //   romaji: "sumimasen"
        // },
        // {
        //   id: 4,
        //   audio: "/audio/n5/lesson1/sentence4.mp3",
        //   transcript: "おはよう",
        //   translation: "Good morning",
        //   romaji: "ohayou"
        // },
        // {
        //   id: 5,
        //   audio: "/audio/n5/lesson1/sentence5.mp3",
        //   transcript: "こんばんは",
        //   translation: "Good evening",
        //   romaji: "konbanwa"
        // }
      ],
    },
    2: {
      id: 2,
      title: "Numbers and Counting",
      description: "Learn basic numbers and counting in Japanese",
      sentences: [
        {
          id: 1,
          audio: "/audio/n5/lesson2/sentence1.mp3",
          transcript: "いち",
          translation: "One",
          romaji: "ichi",
        },
        {
          id: 2,
          audio: "/audio/n5/lesson2/sentence2.mp3",
          transcript: "に",
          translation: "Two",
          romaji: "ni",
        },
        {
          id: 3,
          audio: "/audio/n5/lesson2/sentence3.mp3",
          transcript: "さん",
          translation: "Three",
          romaji: "san",
        },
      ],
    },
  },
  N4: {
    1: {
      id: 1,
      title: "Daily Conversations",
      description: "Common phrases used in daily life",
      sentences: [
        {
          id: 1,
          audio: "/audio/n4/lesson1/sentence1.mp3",
          transcript: "今日はいい天気ですね",
          translation: "It's nice weather today, isn't it?",
          romaji: "kyou wa ii tenki desu ne",
        },
        {
          id: 2,
          audio: "/audio/n4/lesson1/sentence2.mp3",
          transcript: "お疲れ様でした",
          translation: "Good work today",
          romaji: "otsukaresama deshita",
        },
        {
          id: 3,
          audio: "/audio/n4/lesson1/sentence3.mp3",
          transcript: "お元気ですか",
          translation: "How are you?",
          romaji: "ogenki desu ka",
        },
      ],
    },
  },
  N3: {
    1: {
      id: 1,
      title: "Intermediate Conversations",
      description: "More complex daily conversations",
      sentences: [
        {
          id: 1,
          audio: "/audio/n3/lesson1/sentence1.mp3",
          transcript:
            "申し訳ございませんが、もう一度おっしゃっていただけますか",
          translation: "I'm sorry, but could you please say that again?",
          romaji:
            "moushiwake gozaimasen ga, mou ichido osshatte itadakemasu ka",
        },
      ],
    },
  },
  N2: {
    1: {
      id: 1,
      title: "Business Japanese",
      description: "Formal business expressions",
      sentences: [
        {
          id: 1,
          audio: "/audio/n2/lesson1/sentence1.mp3",
          transcript: "お忙しい中、お時間をいただき、ありがとうございます",
          translation:
            "Thank you for taking the time out of your busy schedule",
          romaji: "oisogashii naka, ojikan wo itadaki, arigatou gozaimasu",
        },
      ],
    },
  },
  N1: {
    1: {
      id: 1,
      title: "Advanced Expressions",
      description: "Complex and nuanced Japanese expressions",
      sentences: [
        {
          id: 1,
          audio: "/audio/n1/lesson1/sentence1.mp3",
          transcript: "この件については、改めて検討させていただきます",
          translation: "We will reconsider this matter at another time",
          romaji: "kono ken ni tsuite wa, aratamete kentou sasete itadakimasu",
        },
      ],
    },
  },
};

export const getLesson = (level, lessonId) => {
  // For N5, try to load from JSON first, then fallback to demo data
  if (level === 'N5') {
    const jsonLessons = loadLessonsForLevel('N5');
    const jsonLesson = jsonLessons.find(lesson => lesson.id === lessonId.toString());
    if (jsonLesson) {
      return jsonLesson;
    }
  }
  
  return demoLessons[level]?.[lessonId] || null;
};

export const getAvailableLevels = () => {
  return Object.keys(demoLessons);
};

export const getLessonsForLevel = (level) => {
  // For N5, get lessons from JSON first
  if (level === 'N5') {
    const jsonLessons = loadLessonsForLevel('N5');
    if (jsonLessons.length > 0) {
      return jsonLessons.map(lesson => lesson.id);
    }
  }
  
  return demoLessons[level] ? Object.keys(demoLessons[level]) : [];
};

export const getTotalLessons = () => {
  return Object.values(demoLessons).reduce((total, level) => {
    return total + Object.keys(level).length;
  }, 0);
};

