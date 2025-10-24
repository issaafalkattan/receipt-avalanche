import React from "react";
import { useState, useEffect, useCallback } from "react";
import { FallingReceipt, Receipt } from "./components/FallingReceipt";
import { ReceiptLedger } from "./components/ReceiptLedger";
import { GameTimer } from "./components/GameTimer";
import { GameStats } from "./components/GameStats";
import { CategorySelector } from "./components/CategorySelector";
import { TaxRulesAlert } from "./components/TaxRulesAlert";
import { ComboMeter } from "./components/ComboMeter";
import { PowerUpDisplay, PowerUp } from "./components/PowerUpDisplay";
import { AchievementPopup, Achievement } from "./components/AchievementPopup";
import { ParticleEffect } from "./components/ParticleEffect";
import { SpecialReceipt } from "./components/SpecialReceipt";
import { PanicMeter } from "./components/PanicMeter";
import { MissionsPanel, Mission } from "./components/MissionsPanel";
import { soundManager } from "./components/SoundManager";
import { Button } from "./components/ui/button";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";
import { Play, RotateCcw, Pause, Volume2, VolumeX } from "lucide-react";

const GAME_DURATION = 90;
const TAX_RULE_CHANGE_TIME = 45;

const INITIAL_CATEGORIES = [
  "Work Trip",
  "Equipment",
  "Personal",
  "What even is this?",
];
const NEW_CATEGORIES = [
  "Business",
  "Office Supplies",
  "Meals & Entertainment",
  "Questionable",
];

const CATEGORY_COLORS = ["blue", "green", "orange", "purple"];
const NEW_CATEGORY_COLORS = ["red", "yellow", "purple", "blue"];

const generateReceipts = (): Receipt[] => {
  const vendors = [
    {
      name: "Coffee Planet",
      desc: "Latte & Muffin",
      category: "Personal",
      newCategory: "Meals & Entertainment",
    },
    {
      name: "Tech Store",
      desc: "Wireless Mouse",
      category: "Equipment",
      newCategory: "Office Supplies",
    },
    {
      name: "Airport Taxi",
      desc: "To Conference",
      category: "Work Trip",
      newCategory: "Business",
    },
    {
      name: "Stationery Plus",
      desc: "Pens & Notebooks",
      category: "Equipment",
      newCategory: "Office Supplies",
    },
    {
      name: "Gas Station",
      desc: "Fuel",
      category: "Personal",
      newCategory: "Questionable",
    },
    {
      name: "Hotel Royal",
      desc: "Conference Stay",
      category: "Work Trip",
      newCategory: "Business",
    },
    {
      name: "Bob's Diner",
      desc: "Client Lunch",
      category: "Work Trip",
      newCategory: "Meals & Entertainment",
    },
    {
      name: "Random Shop",
      desc: "Mystery Item",
      category: "What even is this?",
      newCategory: "Questionable",
    },
    {
      name: "Office Depot",
      desc: "Printer Paper",
      category: "Equipment",
      newCategory: "Office Supplies",
    },
    {
      name: "Airline",
      desc: "Flight Ticket",
      category: "Work Trip",
      newCategory: "Business",
    },
    {
      name: "Restaurant",
      desc: "Team Dinner",
      category: "Personal",
      newCategory: "Meals & Entertainment",
    },
    {
      name: "Vague Store",
      desc: "Thing?",
      category: "What even is this?",
      newCategory: "Questionable",
    },
    {
      name: "Car Rental",
      desc: "Week Rental",
      category: "Work Trip",
      newCategory: "Business",
    },
    {
      name: "Laptop World",
      desc: "External Drive",
      category: "Equipment",
      newCategory: "Office Supplies",
    },
    {
      name: "Snack Shack",
      desc: "Chips & Soda",
      category: "Personal",
      newCategory: "Questionable",
    },
  ];

  const readabilities: Array<"clear" | "stained" | "messy"> = [
    "clear",
    "clear",
    "clear",
    "stained",
    "messy",
  ];

  return vendors.map((vendor, index) => ({
    id: `receipt-${index}`,
    amount: (Math.random() * 200 + 10).toFixed(2),
    vendor: vendor.name,
    date: `${Math.floor(Math.random() * 12) + 1}/${
      Math.floor(Math.random() * 28) + 1
    }/24`,
    category: vendor.category,
    newCategory: vendor.newCategory,
    readability:
      readabilities[Math.floor(Math.random() * readabilities.length)],
    description: vendor.desc,
  }));
};

const ACHIEVEMENTS_LIST = [
  {
    id: "first-blood",
    title: "First Blood",
    description: "Sort your first receipt",
    icon: "star" as const,
  },
  {
    id: "combo-5",
    title: "Hot Streak",
    description: "Get a 5x combo",
    icon: "flame" as const,
  },
  {
    id: "combo-10",
    title: "On Fire!",
    description: "Get a 10x combo",
    icon: "flame" as const,
  },
  {
    id: "perfect-10",
    title: "Perfect 10",
    description: "Sort 10 receipts correctly in a row",
    icon: "trophy" as const,
  },
  {
    id: "speed-demon",
    title: "Speed Demon",
    description: "Sort 5 receipts in 10 seconds",
    icon: "zap" as const,
  },
  {
    id: "messy-master",
    title: "Messy Master",
    description: "Correctly sort 5 messy receipts",
    icon: "target" as const,
  },
  {
    id: "survivor",
    title: "Tax Survivor",
    description: "Survive the tax rule change",
    icon: "award" as const,
  },
  {
    id: "century",
    title: "Century Club",
    description: "Score 100 points",
    icon: "trophy" as const,
  },
];

export default function App() {
  const [gameState, setGameState] = useState<
    "menu" | "playing" | "paused" | "ended"
  >("menu");
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [fallingReceipts, setFallingReceipts] = useState<
    Array<{ receipt: Receipt; startX: number }>
  >([]);
  const [specialReceipts, setSpecialReceipts] = useState<
    Array<{
      type: "audit" | "bonus" | "penalty" | "golden";
      startX: number;
      id: string;
    }>
  >([]);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [categoryColors, setCategoryColors] = useState(CATEGORY_COLORS);
  const [ledgers, setLedgers] = useState<Record<string, Receipt[]>>({});
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [incorrect, setIncorrect] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showTaxRuleChange, setShowTaxRuleChange] = useState(false);
  const [taxRulesChanged, setTaxRulesChanged] = useState(false);
  const [nextReceiptIndex, setNextReceiptIndex] = useState(0);

  // New features
  const [combo, setCombo] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [particles, setParticles] = useState<
    Array<{ id: string; x: number; y: number; color: string }>
  >([]);
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [hasShield, setHasShield] = useState(false);
  const [currentAchievement, setCurrentAchievement] =
    useState<Achievement | null>(null);
  const [unlockedAchievements, setUnlockedAchievements] = useState<Set<string>>(
    new Set()
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [messyReceiptsCorrect, setMessyReceiptsCorrect] = useState(0);
  const [lastSortTime, setLastSortTime] = useState(0);
  const [recentSorts, setRecentSorts] = useState<number[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [nightMode, setNightMode] = useState(false);

  // Panic meter calculation
  const panicLevel = Math.min(
    100,
    (fallingReceipts.length + specialReceipts.length) * 10
  );

  // Initialize ledgers
  useEffect(() => {
    const initialLedgers: Record<string, Receipt[]> = {};
    categories.forEach((cat) => {
      initialLedgers[cat] = [];
    });
    setLedgers(initialLedgers);
  }, [categories]);

  // Initialize missions at start of run
  useEffect(() => {
    if (gameState !== "playing") return;
    if (missions.length > 0) return;
    const generated: Mission[] = [
      {
        id: "m1",
        kind: "combo",
        target: 5,
        progress: 0,
        reward: 30,
        completed: false,
        label: "Hit 5x combo",
      },
      {
        id: "m2",
        kind: "messy",
        target: 3,
        progress: 0,
        reward: 20,
        completed: false,
        label: "Sort 3 messy receipts",
      },
      {
        id: "m3",
        kind: "bonus",
        target: 2,
        progress: 0,
        reward: 25,
        completed: false,
        label: "Grab 2 specials",
      },
    ];
    setMissions(generated);
  }, [gameState, missions.length]);

  // Game timer
  useEffect(() => {
    if (gameState !== "playing") return;

    // Check if any power-up is freeze time
    const hasFreeze = powerUps.some((p) => p.type === "freeze" && p.active);
    if (hasFreeze) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameState("ended");
          if (soundEnabled) soundManager.alarm();
          return 0;
        }
        if (prev === 11 && soundEnabled) {
          soundManager.alarm();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, powerUps, soundEnabled]);

  // Tax rules change
  useEffect(() => {
    if (gameState !== "playing") return;

    const timeElapsed = GAME_DURATION - timeLeft;

    if (timeElapsed >= TAX_RULE_CHANGE_TIME && !taxRulesChanged) {
      setShowTaxRuleChange(true);
      if (soundEnabled) soundManager.newTaxRules();

      setTimeout(() => {
        setShowTaxRuleChange(false);
        setCategories(NEW_CATEGORIES);
        setCategoryColors(NEW_CATEGORY_COLORS);

        const newLedgers: Record<string, Receipt[]> = {};
        NEW_CATEGORIES.forEach((cat) => {
          newLedgers[cat] = [];
        });
        setLedgers(newLedgers);

        setScore((prev) => Math.max(0, prev - 50));
        toast.error("All receipts removed! Reorganize with new categories!");

        setTaxRulesChanged(true);
        unlockAchievement("survivor");
      }, 3000);
    }
  }, [timeLeft, gameState, taxRulesChanged, soundEnabled]);

  // Speed increase over time
  useEffect(() => {
    if (gameState !== "playing") return;

    const hasSlow = powerUps.some((p) => p.type === "slow" && p.active);
    const timeElapsed = GAME_DURATION - timeLeft;
    if (timeLeft <= 15 && soundEnabled) {
      soundManager.boss();
    }
    const rushBoost = timeLeft <= 15 ? 0.8 : 0;
    const newSpeed = hasSlow ? 0.5 : 1 + (timeElapsed / 30) * 0.5 + rushBoost;
    setSpeed(newSpeed);
  }, [timeLeft, gameState, powerUps]);

  // Spawn receipts
  useEffect(() => {
    if (gameState !== "playing") return;
    if (nextReceiptIndex >= receipts.length) return;

    const baseInterval = timeLeft <= 15 ? 1400 : 2000;
    const interval = baseInterval / speed;

    const timer = setTimeout(() => {
      const startX = Math.random() * (window.innerWidth - 200);
      setFallingReceipts((prev) => [
        ...prev,
        {
          receipt: receipts[nextReceiptIndex],
          startX,
        },
      ]);
      setNextReceiptIndex((prev) => prev + 1);
    }, interval);

    return () => clearTimeout(timer);
  }, [gameState, receipts, speed, nextReceiptIndex]);

  // Spawn special receipts periodically
  useEffect(() => {
    if (gameState !== "playing") return;

    const timer = setInterval(() => {
      const chance = timeLeft <= 15 ? 0.45 : 0.3;
      if (Math.random() < chance) {
        const types: Array<"audit" | "bonus" | "penalty" | "golden"> = [
          "audit",
          "bonus",
          "penalty",
          "golden",
        ];
        const type = types[Math.floor(Math.random() * types.length)];
        const startX = Math.random() * (window.innerWidth - 200);
        setSpecialReceipts((prev) => [
          ...prev,
          {
            type,
            startX,
            id: `special-${Date.now()}`,
          },
        ]);
      }
    }, 8000);

    return () => clearInterval(timer);
  }, [gameState]);

  // Update power-ups
  useEffect(() => {
    if (gameState !== "playing") return;

    const timer = setInterval(() => {
      setPowerUps((prev) =>
        prev
          .map((p) => {
            if (p.active && p.duration > 0) {
              return { ...p, duration: p.duration - 0.1 };
            }
            if (p.duration <= 0) {
              return { ...p, active: false };
            }
            return p;
          })
          .filter((p) => p.active)
      );
    }, 100);

    return () => clearInterval(timer);
  }, [gameState]);

  // Update multiplier based on combo and trigger fever time
  useEffect(() => {
    const newMultiplier = Math.floor(combo / 3) + 1;
    setMultiplier(Math.min(newMultiplier, 5));
    const feverActive = powerUps.some((p) => p.type === "fever" && p.active);
    if (combo >= 8 && !feverActive && gameState === "playing") {
      setPowerUps((prev) => [
        ...prev,
        { type: "fever", duration: 8, active: true } as PowerUp,
      ]);
      if (soundEnabled) soundManager.fever();
      toast.success("🔥 FEVER TIME! Points are flowing!");
    }
    setMissions((prev) =>
      prev.map((m) =>
        m.kind === "combo" && !m.completed
          ? { ...m, progress: Math.max(m.progress, combo) }
          : m
      )
    );
  }, [combo, powerUps, gameState, soundEnabled]);

  // Clear particles after animation
  useEffect(() => {
    if (particles.length > 0) {
      const timer = setTimeout(() => {
        setParticles([]);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [particles]);

  // Clear achievement popup
  useEffect(() => {
    if (currentAchievement) {
      const timer = setTimeout(() => {
        setCurrentAchievement(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [currentAchievement]);

  const unlockAchievement = (id: string) => {
    if (unlockedAchievements.has(id)) return;

    const achievement = ACHIEVEMENTS_LIST.find((a) => a.id === id);
    if (achievement) {
      setUnlockedAchievements((prev) => new Set(prev).add(id));
      setCurrentAchievement(achievement);
      if (soundEnabled) soundManager.achievement();
      toast.success(`🏆 ${achievement.title}`);
    }
  };

  const startGame = () => {
    const allReceipts = generateReceipts();
    setReceipts(allReceipts);
    setFallingReceipts([]);
    setSpecialReceipts([]);
    setNextReceiptIndex(0);
    setTimeLeft(GAME_DURATION);
    setScore(0);
    setCorrect(0);
    setIncorrect(0);
    setSpeed(1);
    setCombo(0);
    setMultiplier(1);
    setTaxRulesChanged(false);
    setCategories(INITIAL_CATEGORIES);
    setCategoryColors(CATEGORY_COLORS);
    setPowerUps([]);
    setHasShield(false);
    setMessyReceiptsCorrect(0);
    setRecentSorts([]);

    const initialLedgers: Record<string, Receipt[]> = {};
    INITIAL_CATEGORIES.forEach((cat) => {
      initialLedgers[cat] = [];
    });
    setLedgers(initialLedgers);

    setGameState("playing");
    toast.success("Tax deadline is tomorrow! Sort those receipts!");
  };

  const handleGrabReceipt = useCallback(
    (receipt: Receipt) => {
      setFallingReceipts((prev) =>
        prev.filter((fr) => fr.receipt.id !== receipt.id)
      );
      setSelectedReceipt(receipt);
      if (soundEnabled) soundManager.grab();
    },
    [soundEnabled]
  );

  const handleGrabSpecialReceipt = useCallback(
    (id: string, type: "audit" | "bonus" | "penalty" | "golden") => {
      setSpecialReceipts((prev) => prev.filter((sr) => sr.id !== id));

      if (type === "audit") {
        const bonus = 50;
        setScore((prev) => prev + bonus);
        toast.success(`🚨 Audit Alert grabbed! +${bonus} points!`);
        addParticles(window.innerWidth / 2, window.innerHeight / 2, "#ef4444");
        setMissions((prev) =>
          prev.map((m) =>
            m.kind === "bonus" && !m.completed
              ? { ...m, progress: m.progress + 1 }
              : m
          )
        );
      } else if (type === "bonus") {
        const bonus = 30;
        setScore((prev) => prev + bonus);
        toast.success(`💰 Bonus grabbed! +${bonus} points!`);
        addParticles(window.innerWidth / 2, window.innerHeight / 2, "#22c55e");
        setMissions((prev) =>
          prev.map((m) =>
            m.kind === "bonus" && !m.completed
              ? { ...m, progress: m.progress + 1 }
              : m
          )
        );
      } else if (type === "penalty") {
        // Random power-up
        const powerUpTypes: Array<
          "freeze" | "slow" | "auto-sort" | "double" | "shield"
        > = ["freeze", "slow", "auto-sort", "double", "shield"];
        const randomPowerUp =
          powerUpTypes[Math.floor(Math.random() * powerUpTypes.length)];

        setPowerUps((prev) => [
          ...prev,
          {
            type: randomPowerUp,
            duration: 5,
            active: true,
          },
        ]);

        if (soundEnabled) soundManager.powerUp();
        toast.success(`⚡ Power-up activated: ${randomPowerUp.toUpperCase()}!`);
        addParticles(window.innerWidth / 2, window.innerHeight / 2, "#a855f7");
        if (randomPowerUp === "shield") {
          setHasShield(true);
          if (soundEnabled) soundManager.shield();
        }
        if (randomPowerUp === "double" && soundEnabled) {
          soundManager.doublePoints();
        }
      } else if (type === "golden") {
        // Golden receipt adds time and points and triggers short fever
        setTimeLeft((prev) => Math.min(prev + 10, GAME_DURATION));
        setScore((prev) => prev + 40);
        toast.success("🌟 Golden Receipt! +10s and +40 points!");
        addParticles(window.innerWidth / 2, window.innerHeight / 2, "#f59e0b");
        if (soundEnabled) soundManager.golden();
        setPowerUps((prev) => [
          ...prev,
          { type: "fever", duration: 6, active: true } as PowerUp,
        ]);
        setMissions((prev) =>
          prev.map((m) =>
            m.kind === "bonus" && !m.completed
              ? { ...m, progress: m.progress + 1 }
              : m
          )
        );
      }
    },
    [soundEnabled]
  );

  const addParticles = (x: number, y: number, color: string) => {
    setParticles([{ id: Date.now().toString(), x, y, color }]);
  };

  const handleCategorySelect = (category: string) => {
    if (!selectedReceipt) return;

    const correctCategory = taxRulesChanged
      ? (selectedReceipt as any).newCategory
      : selectedReceipt.category;

    const isCorrect = category === correctCategory;
    const currentTime = Date.now();

    if (isCorrect) {
      const hasDouble = powerUps.some((p) => p.type === "double" && p.active);
      const isFever = powerUps.some((p) => p.type === "fever" && p.active);
      const points = 10 * multiplier * (hasDouble ? 2 : 1) * (isFever ? 2 : 1);
      setScore((prev) => prev + points);
      setCorrect((prev) => prev + 1);
      setCombo((prev) => prev + 1);

      // Track recent sorts for speed achievement
      setRecentSorts((prev) => [...prev, currentTime].slice(-5));

      if (soundEnabled) {
        soundManager.correct();
        if (combo >= 2) soundManager.combo();
      }

      toast.success(
        `+${points} points! ${selectedReceipt.vendor} sorted correctly!`
      );

      // Track messy receipts
      if (selectedReceipt.readability === "messy") {
        const newCount = messyReceiptsCorrect + 1;
        setMessyReceiptsCorrect(newCount);
        if (newCount === 5) unlockAchievement("messy-master");
        setMissions((prev) =>
          prev.map((m) =>
            m.kind === "messy" && !m.completed
              ? { ...m, progress: m.progress + 1 }
              : m
          )
        );
      }

      // Check achievements
      if (correct === 0) unlockAchievement("first-blood");
      if (combo === 4) unlockAchievement("combo-5");
      if (combo === 9) unlockAchievement("combo-10");
      if (combo === 9) unlockAchievement("perfect-10");

      // Speed demon check
      if (recentSorts.length >= 4) {
        const timeDiff = currentTime - recentSorts[0];
        if (timeDiff <= 10000) {
          unlockAchievement("speed-demon");
        }
      }

      addParticles(window.innerWidth / 2, window.innerHeight / 2, "#22c55e");
    } else {
      if (hasShield) {
        setHasShield(false);
        toast("🛡️ Shield blocked the penalty!");
      } else {
        setScore((prev) => Math.max(0, prev - 5));
      }
      setIncorrect((prev) => prev + 1);
      setCombo(0);

      if (soundEnabled) soundManager.wrong();
      toast.error(`-5 points! Wrong category!`);
      addParticles(window.innerWidth / 2, window.innerHeight / 2, "#ef4444");
    }

    // Check century achievement
    const hasDouble = powerUps.some((p) => p.type === "double" && p.active);
    const isFever = powerUps.some((p) => p.type === "fever" && p.active);
    const projected =
      score +
      (isCorrect
        ? 10 * multiplier * (hasDouble ? 2 : 1) * (isFever ? 2 : 1)
        : hasShield
        ? 0
        : -5);
    if (projected >= 100) {
      unlockAchievement("century");
    }

    setLedgers((prev) => ({
      ...prev,
      [category]: [...(prev[category] || []), selectedReceipt],
    }));

    setSelectedReceipt(null);
    setLastSortTime(currentTime);
  };

  // Complete missions and award rewards
  useEffect(() => {
    if (missions.length === 0) return;
    setMissions((prev) =>
      prev.map((m) => {
        if (m.completed) return m;
        const done = m.progress >= m.target;
        if (done) {
          if (soundEnabled) soundManager.mission();
          toast.success(`✅ Mission complete! +${m.reward} points`);
          setScore((s) => s + m.reward);
        }
        return { ...m, completed: done };
      })
    );
  }, [missions, soundEnabled]);

  // Ledger is read-only now

  const togglePause = () => {
    if (gameState === "playing") {
      setGameState("paused");
    } else if (gameState === "paused") {
      setGameState("playing");
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameState === "playing" || gameState === "paused") {
        if (e.key === " " || e.key === "Escape") {
          e.preventDefault();
          togglePause();
        }
      }

      if (gameState === "playing" && selectedReceipt && !isNaN(Number(e.key))) {
        const index = Number(e.key) - 1;
        if (index >= 0 && index < categories.length) {
          handleCategorySelect(categories[index]);
        }
      }

      if (e.key === "m" || e.key === "M") {
        setSoundEnabled((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [gameState, selectedReceipt, categories]);

  return (
    <div
      className={`min-h-screen overflow-hidden ${
        nightMode
          ? "bg-gradient-to-br from-gray-900 via-slate-900 to-black"
          : "bg-gradient-to-br from-amber-50 via-orange-50 to-red-50"
      }`}
    >
      <Toaster position="top-center" />

      {/* Particles */}
      {particles.map((p) => (
        <React.Fragment key={p.id}>
          <ParticleEffect x={p.x} y={p.y} color={p.color} />
        </React.Fragment>
      ))}

      {/* Achievement popup */}
      <AchievementPopup achievement={currentAchievement} />

      {gameState === "menu" && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center max-w-2xl">
            <h1 className="text-6xl mb-4">🧾 The Great Receipt Avalanche</h1>
            <p className="text-2xl text-red-600 mb-8">
              "Your tax deadline is tomorrow. Good luck."
            </p>

            <div className="bg-white border-4 border-gray-800 rounded-lg p-8 mb-8 text-left shadow-xl">
              <h2 className="text-2xl mb-4">How to Play:</h2>
              <ul className="space-y-2 text-lg">
                <li>📋 Click falling receipts to grab them</li>
                <li>
                  📊 Sort receipts into the correct categories (or press 1-4)
                </li>
                <li>⚡ Receipts fall faster over time</li>
                <li>☕ Some receipts are coffee-stained and hard to read</li>
                <li>🔥 Build combos for multipliers!</li>
                <li>⭐ Grab special receipts for bonuses & power-ups!</li>
                <li>
                  🚨 <span className="text-red-600">NEW TAX RULES</span> will
                  force you to reorganize!
                </li>
                <li>⏰ Complete before the tax deadline!</li>
              </ul>

              <div className="mt-6 p-4 bg-yellow-100 border-2 border-yellow-600 rounded">
                <p>+10 points × multiplier for correct sorting</p>
                <p>-5 points for wrong category</p>
                <p>-50 points when tax rules change</p>
                <p className="mt-2 text-sm">
                  Press SPACE to pause • M to toggle sound
                </p>
              </div>
            </div>

            <Button onClick={startGame} size="lg" className="text-xl px-8 py-6">
              <Play className="w-6 h-6 mr-2" />
              Start Game
            </Button>
          </div>
        </div>
      )}

      {(gameState === "playing" || gameState === "paused") && (
        <>
          {/* Header */}
          <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur border-b-4 border-gray-800 p-4 z-40">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <h1 className="text-3xl">🧾 Receipt Avalanche</h1>
              <div className="flex items-center gap-4">
                <PanicMeter level={panicLevel} />
                <GameTimer timeLeft={timeLeft} isWarning={timeLeft <= 10} />
                <Button onClick={togglePause} variant="outline" size="sm">
                  <Pause className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  variant="outline"
                  size="sm"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </Button>
                <Button
                  onClick={() => setNightMode((n) => !n)}
                  variant="outline"
                  size="sm"
                >
                  {nightMode ? "Day" : "Night"}
                </Button>
              </div>
              <GameStats
                score={score}
                correct={correct}
                incorrect={incorrect}
                speed={speed}
              />
            </div>
          </div>

          {/* Combo meter */}
          <ComboMeter combo={combo} multiplier={multiplier} />

          {/* Power-ups display */}
          <PowerUpDisplay powerUps={powerUps} />

          {/* Missions */}
          <MissionsPanel missions={missions} />

          {/* Ledgers */}
          <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur border-t-4 border-gray-800 p-4 z-30">
            <div className="grid grid-cols-4 gap-4 max-w-7xl mx-auto">
              {categories.map((category, index) => (
                <div key={category} className="relative">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs">
                    Press {index + 1}
                  </div>
                  <ReceiptLedger
                    category={category}
                    color={categoryColors[index]}
                    receipts={ledgers[category] || []}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Falling receipts area */}
          {gameState === "playing" && (
            <div className="fixed inset-0 pt-24 pb-64 pointer-events-none">
              <div className="relative w-full h-full pointer-events-auto">
                {fallingReceipts.map((fr) => (
                  <React.Fragment key={fr.receipt.id}>
                    <FallingReceipt
                      receipt={fr.receipt}
                      onGrab={handleGrabReceipt}
                      speed={8 / speed}
                      startX={fr.startX}
                    />
                  </React.Fragment>
                ))}
                {specialReceipts.map((sr) => (
                  <React.Fragment key={sr.id}>
                    <SpecialReceipt
                      type={sr.type}
                      onGrab={() => handleGrabSpecialReceipt(sr.id, sr.type)}
                      speed={6 / speed}
                      startX={sr.startX}
                    />
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Pause overlay */}
          {gameState === "paused" && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 text-center">
                <h2 className="text-4xl mb-4">⏸️ PAUSED</h2>
                <p className="text-xl mb-6">Take a breath...</p>
                <Button onClick={togglePause} size="lg">
                  <Play className="w-6 h-6 mr-2" />
                  Resume
                </Button>
              </div>
            </div>
          )}

          {/* Category selector modal */}
          <CategorySelector
            receipt={selectedReceipt}
            categories={categories}
            onSelect={handleCategorySelect}
            onCancel={() => setSelectedReceipt(null)}
          />

          {/* Tax rules change alert */}
          {showTaxRuleChange && <TaxRulesAlert />}
        </>
      )}

      {gameState === "ended" && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center max-w-2xl">
            <h1 className="text-6xl mb-4">⏰ Time's Up!</h1>
            <p className="text-2xl mb-8">Tax deadline has passed!</p>

            <div className="bg-white border-4 border-gray-800 rounded-lg p-8 mb-8 shadow-xl">
              <h2 className="text-3xl mb-6">Final Score</h2>
              <div className="grid grid-cols-3 gap-4 text-center mb-6">
                <div className="bg-blue-100 border-2 border-blue-500 rounded p-4">
                  <p className="text-4xl">{score}</p>
                  <p className="text-sm text-gray-600">Total Score</p>
                </div>
                <div className="bg-green-100 border-2 border-green-500 rounded p-4">
                  <p className="text-4xl text-green-600">{correct}</p>
                  <p className="text-sm text-gray-600">Correct</p>
                </div>
                <div className="bg-red-100 border-2 border-red-500 rounded p-4">
                  <p className="text-4xl text-red-600">{incorrect}</p>
                  <p className="text-sm text-gray-600">Incorrect</p>
                </div>
              </div>

              <div className="text-left space-y-2 mb-6">
                <p className="text-lg">
                  📊 Receipts sorted: {correct + incorrect}
                </p>
                <p className="text-lg">
                  🎯 Accuracy:{" "}
                  {correct + incorrect > 0
                    ? Math.round((correct / (correct + incorrect)) * 100)
                    : 0}
                  %
                </p>
                {taxRulesChanged && (
                  <p className="text-lg text-orange-600">
                    ⚡ Survived the tax rule change!
                  </p>
                )}
              </div>

              {unlockedAchievements.size > 0 && (
                <div className="border-t-2 border-gray-300 pt-4">
                  <h3 className="text-xl mb-3">
                    🏆 Achievements Unlocked ({unlockedAchievements.size})
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {ACHIEVEMENTS_LIST.filter((a) =>
                      unlockedAchievements.has(a.id)
                    ).map((achievement) => (
                      <div
                        key={achievement.id}
                        className="bg-yellow-100 border-2 border-yellow-500 rounded p-2 text-sm"
                      >
                        <p>{achievement.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Button onClick={startGame} size="lg" className="text-xl px-8 py-6">
              <RotateCcw className="w-6 h-6 mr-2" />
              Try Again
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
