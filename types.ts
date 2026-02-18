
export interface VideoSource {
  type: 'youtube' | 'facebook' | 'upload';
  url: string;
}

export interface DailyDevotional {
  day: number;
  title: string;
  verse: string;
  message: string;
  reflection: string;
}

export interface HighlightClip {
  startTime: string;
  endTime: string;
  description: string;
  caption: string;
}

export interface AISermonData {
  transcript: string;
  summary: string;
  keyPoints: string[];
  scriptures: string[];
  devotionals: DailyDevotional[];
  highlightClips: HighlightClip[];
  socialMediaCaptions: {
    tiktok: string;
    reels: string;
    shorts: string;
  };
}

export interface Sermon {
  id: string;
  title: string;
  preacher: string;
  date: string;
  description: string;
  videoSource: VideoSource;
  aiData: AISermonData;
  thumbnail?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}
