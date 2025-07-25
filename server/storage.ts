import { type User, type InsertUser, type CulturalChallenge, type InsertChallenge, type CulturalRegion, type InsertRegion, type CulturalSound, type InsertSound, type PlayerProgress, type InsertProgress, type Achievement } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserStats(id: string, score: number, level: number, culturesUnlocked: number): Promise<User | undefined>;

  // Challenge methods
  getAllChallenges(): Promise<CulturalChallenge[]>;
  getChallengesByCategory(category: string): Promise<CulturalChallenge[]>;
  getChallengesByRegion(region: string): Promise<CulturalChallenge[]>;
  getRandomChallenge(): Promise<CulturalChallenge | undefined>;
  createChallenge(challenge: InsertChallenge): Promise<CulturalChallenge>;

  // Region methods
  getAllRegions(): Promise<CulturalRegion[]>;
  updateRegionStatus(id: string, status: string): Promise<CulturalRegion | undefined>;

  // Sound methods
  getAllSounds(): Promise<CulturalSound[]>;
  getSoundsByOrigin(origin: string): Promise<CulturalSound[]>;

  // Progress methods
  getUserProgress(userId: string): Promise<PlayerProgress[]>;
  updateProgress(progress: InsertProgress): Promise<PlayerProgress>;

  // Achievement methods
  getAllAchievements(): Promise<Achievement[]>;
  getUserAchievements(userId: string): Promise<Achievement[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private challenges: Map<string, CulturalChallenge>;
  private regions: Map<string, CulturalRegion>;
  private sounds: Map<string, CulturalSound>;
  private progress: Map<string, PlayerProgress>;
  private achievements: Map<string, Achievement>;

  constructor() {
    this.users = new Map();
    this.challenges = new Map();
    this.regions = new Map();
    this.sounds = new Map();
    this.progress = new Map();
    this.achievements = new Map();

    this.initializeData();
  }

  private initializeData() {
    // Initialize sample challenges
    const sampleChallenges: CulturalChallenge[] = [
      {
        id: randomUUID(),
        title: "Japanese Tea Ceremony Traditions",
        description: "Learn about the ancient art of the Japanese tea ceremony and its cultural significance in building harmony and respect.",
        question: "What is the traditional greeting used at the beginning of a tea ceremony?",
        options: [
          { text: "Konnichiwa, hajimemashite", correct: false },
          { text: "Yoroshiku onegaishimasu", correct: true },
          { text: "Ocha wo itadakimasu", correct: false }
        ],
        category: "traditions",
        region: "japan",
        difficulty: 2,
        imageUrl: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        audioUrl: null
      },
      {
        id: randomUUID(),
        title: "Indian Classical Music",
        description: "Discover the rich tradition of Indian classical music and its spiritual connections.",
        question: "Which instrument is considered the king of Indian classical music?",
        options: [
          { text: "Tabla", correct: false },
          { text: "Sitar", correct: true },
          { text: "Flute", correct: false }
        ],
        category: "music",
        region: "india",
        difficulty: 1,
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        audioUrl: null
      }
    ];

    sampleChallenges.forEach(challenge => {
      this.challenges.set(challenge.id, challenge);
    });

    // Initialize regions
    const sampleRegions: CulturalRegion[] = [
      {
        id: randomUUID(),
        name: "Japan",
        coordinates: { x: 70, y: 30 },
        status: "completed",
        challengeCount: 25
      },
      {
        id: randomUUID(),
        name: "India",
        coordinates: { x: 65, y: 45 },
        status: "available",
        challengeCount: 30
      },
      {
        id: randomUUID(),
        name: "Mexico",
        coordinates: { x: 15, y: 45 },
        status: "available",
        challengeCount: 20
      }
    ];

    sampleRegions.forEach(region => {
      this.regions.set(region.id, region);
    });

    // Initialize sounds
    const sampleSounds: CulturalSound[] = [
      {
        id: randomUUID(),
        name: "Shakuhachi Flute",
        origin: "Traditional Japanese",
        audioUrl: "/sounds/shakuhachi.mp3",
        waveformData: [12, 18, 8, 22, 15, 20, 10, 25]
      },
      {
        id: randomUUID(),
        name: "Tabla Drums",
        origin: "Indian Classical",
        audioUrl: "/sounds/tabla.mp3",
        waveformData: [15, 20, 25, 18, 12, 28, 16, 22]
      },
      {
        id: randomUUID(),
        name: "Mariachi Guitar",
        origin: "Mexican Folk",
        audioUrl: "/sounds/mariachi.mp3",
        waveformData: [20, 14, 26, 19, 23, 11, 17, 21]
      }
    ];

    sampleSounds.forEach(sound => {
      this.sounds.set(sound.id, sound);
    });

    // Initialize achievements
    const sampleAchievements: Achievement[] = [
      {
        id: randomUUID(),
        name: "Cultural Explorer",
        description: "Completed 25 challenges",
        icon: "trophy",
        requirement: { type: "challenges_completed", value: 25 }
      },
      {
        id: randomUUID(),
        name: "Tea Master",
        description: "Expert in Asian traditions",
        icon: "star",
        requirement: { type: "category_mastery", category: "traditions", region: "asia" }
      }
    ];

    sampleAchievements.forEach(achievement => {
      this.achievements.set(achievement.id, achievement);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, score: 0, level: 1, culturesUnlocked: 0 };
    this.users.set(id, user);
    return user;
  }

  async updateUserStats(id: string, score: number, level: number, culturesUnlocked: number): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;

    const updatedUser = { ...user, score, level, culturesUnlocked };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllChallenges(): Promise<CulturalChallenge[]> {
    return Array.from(this.challenges.values());
  }

  async getChallengesByCategory(category: string): Promise<CulturalChallenge[]> {
    return Array.from(this.challenges.values()).filter(challenge => challenge.category === category);
  }

  async getChallengesByRegion(region: string): Promise<CulturalChallenge[]> {
    return Array.from(this.challenges.values()).filter(challenge => challenge.region === region);
  }

  async getRandomChallenge(): Promise<CulturalChallenge | undefined> {
    const challenges = Array.from(this.challenges.values());
    if (challenges.length === 0) return undefined;
    return challenges[Math.floor(Math.random() * challenges.length)];
  }

  async createChallenge(insertChallenge: InsertChallenge): Promise<CulturalChallenge> {
    const id = randomUUID();
    const challenge: CulturalChallenge = { ...insertChallenge, id };
    this.challenges.set(id, challenge);
    return challenge;
  }

  async getAllRegions(): Promise<CulturalRegion[]> {
    return Array.from(this.regions.values());
  }

  async updateRegionStatus(id: string, status: string): Promise<CulturalRegion | undefined> {
    const region = this.regions.get(id);
    if (!region) return undefined;

    const updatedRegion = { ...region, status };
    this.regions.set(id, updatedRegion);
    return updatedRegion;
  }

  async getAllSounds(): Promise<CulturalSound[]> {
    return Array.from(this.sounds.values());
  }

  async getSoundsByOrigin(origin: string): Promise<CulturalSound[]> {
    return Array.from(this.sounds.values()).filter(sound => sound.origin.includes(origin));
  }

  async getUserProgress(userId: string): Promise<PlayerProgress[]> {
    return Array.from(this.progress.values()).filter(p => p.userId === userId);
  }

  async updateProgress(insertProgress: InsertProgress): Promise<PlayerProgress> {
    const id = randomUUID();
    const progress: PlayerProgress = { ...insertProgress, id };
    this.progress.set(id, progress);
    return progress;
  }

  async getAllAchievements(): Promise<Achievement[]> {
    return Array.from(this.achievements.values());
  }

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    // For demo purposes, return all achievements
    return Array.from(this.achievements.values());
  }
}

export const storage = new MemStorage();
