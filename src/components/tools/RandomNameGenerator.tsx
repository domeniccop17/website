"use client";

import { useState, useCallback } from "react";

type Gender = "any" | "male" | "female";
type Origin = "English" | "Spanish" | "Japanese" | "Indian" | "French" | "Italian" | "German" | "Arabic" | "Korean" | "African";

const NAMES: Record<Origin, { male: string[]; female: string[]; last: string[] }> = {
  English: {
    male: ["James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles", "Daniel", "Matthew", "Anthony", "Mark", "Donald", "Steven", "Andrew", "Paul", "Joshua", "Kenneth", "Kevin", "Brian", "George", "Timothy", "Ronald", "Edward", "Jason", "Jeffrey", "Ryan", "Jacob", "Gary", "Nicholas"],
    female: ["Mary", "Patricia", "Jennifer", "Linda", "Barbara", "Elizabeth", "Susan", "Jessica", "Sarah", "Karen", "Lisa", "Nancy", "Betty", "Margaret", "Sandra", "Ashley", "Dorothy", "Kimberly", "Emily", "Donna", "Michelle", "Carol", "Amanda", "Melissa", "Deborah", "Stephanie", "Rebecca", "Sharon", "Laura", "Cynthia", "Kathleen", "Amy"],
    last: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young"],
  },
  Spanish: {
    male: ["Carlos", "Miguel", "Jose", "Juan", "Luis", "Pedro", "Jorge", "Alejandro", "Diego", "Fernando", "Rafael", "Pablo", "Andres", "Santiago", "Eduardo", "Ricardo", "Sergio", "Francisco", "Javier", "Daniel", "Manuel", "Antonio", "Gabriel", "Enrique", "Oscar", "Alberto", "Roberto", "Emilio", "Raul", "Marco", "Ivan", "Hector"],
    female: ["Maria", "Carmen", "Ana", "Isabel", "Laura", "Sofia", "Elena", "Lucia", "Rosa", "Teresa", "Pilar", "Marta", "Paula", "Andrea", "Catalina", "Valentina", "Daniela", "Camila", "Gabriela", "Fernanda", "Patricia", "Adriana", "Alejandra", "Victoria", "Claudia", "Natalia", "Mariana", "Jimena", "Lorena", "Carolina", "Monica", "Veronica"],
    last: ["Garcia", "Rodriguez", "Martinez", "Lopez", "Gonzalez", "Hernandez", "Perez", "Sanchez", "Ramirez", "Torres", "Flores", "Rivera", "Gomez", "Diaz", "Reyes", "Morales", "Cruz", "Ortiz", "Gutierrez", "Chavez", "Ramos", "Vargas", "Castillo", "Mendoza", "Jimenez", "Ruiz", "Alvarez", "Romero", "Medina", "Aguilar", "Navarro", "Delgado"],
  },
  Japanese: {
    male: ["Haruto", "Yuto", "Sota", "Riku", "Haruki", "Hinata", "Yuma", "Kaito", "Sora", "Ren", "Takumi", "Kota", "Hayato", "Ryota", "Sosuke", "Shota", "Daiki", "Kento", "Yusei", "Akira", "Kenji", "Takeshi", "Masato", "Naoki", "Ryuji", "Satoshi", "Yuki", "Kazuki", "Tsubasa", "Taichi", "Kosei", "Minato"],
    female: ["Hina", "Yui", "Mio", "Sakura", "Ichika", "Akari", "Aoi", "Himari", "Yuna", "Rin", "Koharu", "Mei", "Miyu", "Hana", "Nanami", "Riko", "Yuzuki", "Kanna", "Saki", "Mana", "Natsuki", "Ema", "Ayaka", "Misaki", "Haruka", "Momoka", "Kaede", "Shiori", "Asuka", "Rena", "Kanon", "Wakana"],
    last: ["Sato", "Suzuki", "Takahashi", "Tanaka", "Watanabe", "Ito", "Yamamoto", "Nakamura", "Kobayashi", "Kato", "Yoshida", "Yamada", "Sasaki", "Yamaguchi", "Matsumoto", "Inoue", "Kimura", "Hayashi", "Shimizu", "Yamazaki", "Mori", "Abe", "Ikeda", "Hashimoto", "Ishikawa", "Ogawa", "Maeda", "Fujita", "Okada", "Goto", "Hasegawa", "Murakami"],
  },
  Indian: {
    male: ["Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Reyansh", "Sai", "Arnav", "Ayaan", "Krishna", "Ishaan", "Shaurya", "Atharva", "Advait", "Dhruv", "Kabir", "Ritvik", "Aarush", "Kian", "Darsh", "Rohan", "Vikram", "Raj", "Amit", "Nikhil", "Siddharth", "Pranav", "Dev", "Rahul", "Manish", "Kunal", "Anand"],
    female: ["Aadhya", "Ananya", "Aanya", "Diya", "Myra", "Sara", "Aarohi", "Anvi", "Prisha", "Riya", "Isha", "Kavya", "Navya", "Anika", "Kiara", "Saanvi", "Pari", "Avni", "Meera", "Nisha", "Pooja", "Shruti", "Tanvi", "Priya", "Neha", "Divya", "Anjali", "Sneha", "Kritika", "Aditi", "Ishita", "Trisha"],
    last: ["Sharma", "Patel", "Singh", "Kumar", "Gupta", "Reddy", "Nair", "Joshi", "Verma", "Mehta", "Shah", "Rao", "Das", "Iyer", "Pillai", "Menon", "Chopra", "Bhat", "Desai", "Kapoor", "Agarwal", "Mishra", "Sinha", "Thakur", "Chauhan", "Kulkarni", "Deshpande", "Patil", "Banerjee", "Mukherjee", "Chatterjee", "Ghosh"],
  },
  French: {
    male: ["Gabriel", "Louis", "Raphael", "Jules", "Adam", "Lucas", "Leo", "Hugo", "Arthur", "Nathan", "Liam", "Ethan", "Paul", "Noel", "Tom", "Sacha", "Mathis", "Axel", "Maxime", "Antoine", "Alexandre", "Pierre", "Nicolas", "Julien", "Theo", "Baptiste", "Victor", "Romain", "Thomas", "Clement", "Francois", "Laurent"],
    female: ["Emma", "Louise", "Jade", "Alice", "Chloe", "Lea", "Manon", "Rose", "Anna", "Lina", "Mila", "Ambre", "Julia", "Juliette", "Camille", "Charlotte", "Margot", "Lola", "Agathe", "Clara", "Victoire", "Ines", "Adele", "Eva", "Lucie", "Marie", "Sophie", "Aurelie", "Eloise", "Oceane", "Mathilde", "Clemence"],
    last: ["Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard", "Petit", "Durand", "Leroy", "Moreau", "Simon", "Laurent", "Lefebvre", "Michel", "Garcia", "David", "Bertrand", "Roux", "Vincent", "Fournier", "Morel", "Girard", "Andre", "Lefevre", "Mercier", "Dupont", "Lambert", "Bonnet", "Francois", "Martinez", "Legrand", "Garnier"],
  },
  Italian: {
    male: ["Leonardo", "Francesco", "Alessandro", "Lorenzo", "Mattia", "Andrea", "Gabriele", "Tommaso", "Riccardo", "Edoardo", "Luca", "Marco", "Giuseppe", "Giovanni", "Antonio", "Davide", "Federico", "Simone", "Pietro", "Nicolo", "Filippo", "Matteo", "Stefano", "Roberto", "Fabio", "Giorgio", "Daniele", "Emanuele", "Paolo", "Vincenzo", "Salvatore", "Carlo"],
    female: ["Sofia", "Giulia", "Aurora", "Alice", "Ginevra", "Emma", "Giorgia", "Greta", "Beatrice", "Anna", "Chiara", "Sara", "Martina", "Elisa", "Francesca", "Valentina", "Alessia", "Elena", "Federica", "Silvia", "Ilaria", "Roberta", "Claudia", "Serena", "Paola", "Lucia", "Michela", "Laura", "Arianna", "Camilla", "Bianca", "Rosa"],
    last: ["Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco", "Bruno", "Gallo", "Conti", "DeLuca", "Costa", "Giordano", "Mancini", "Rizzo", "Lombardi", "Moretti", "Barbieri", "Fontana", "Santoro", "Mariani", "Rinaldi", "Caruso", "Ferrara", "Gatti", "Pellegrini", "Palumbo", "Sanna", "Farina"],
  },
  German: {
    male: ["Noah", "Leon", "Paul", "Finn", "Elias", "Felix", "Lukas", "Maximilian", "Liam", "Ben", "Jonas", "Alexander", "Moritz", "Niklas", "Julian", "Sebastian", "Tobias", "Florian", "Philipp", "Matthias", "Jan", "Erik", "Stefan", "Lars", "Kai", "Hannes", "Friedrich", "Heinrich", "Klaus", "Dieter", "Wolfgang", "Karl"],
    female: ["Mia", "Emma", "Hannah", "Sofia", "Emilia", "Lina", "Marie", "Ella", "Anna", "Lea", "Clara", "Lena", "Luisa", "Johanna", "Sophia", "Charlotte", "Frieda", "Ida", "Greta", "Nele", "Katharina", "Elisabeth", "Marlene", "Annika", "Heidi", "Ingrid", "Petra", "Monika", "Brigitte", "Ursula", "Sabine", "Claudia"],
    last: ["Muller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Schulz", "Hoffmann", "Schafer", "Koch", "Bauer", "Richter", "Klein", "Wolf", "Schroder", "Neumann", "Schwarz", "Zimmermann", "Braun", "Kruger", "Hofmann", "Hartmann", "Lange", "Schmitt", "Werner", "Schmitz", "Krause", "Meier", "Lehmann", "Schmid"],
  },
  Arabic: {
    male: ["Ahmed", "Mohamed", "Ali", "Omar", "Yusuf", "Ibrahim", "Hassan", "Hussein", "Khalid", "Tariq", "Amir", "Faisal", "Samir", "Rashid", "Nasser", "Waleed", "Zaid", "Hamza", "Bilal", "Karim", "Adnan", "Jamal", "Salim", "Mustafa", "Rami", "Sami", "Tarek", "Bassam", "Hani", "Mazen", "Nabil", "Wael"],
    female: ["Fatima", "Aisha", "Maryam", "Zahra", "Noor", "Layla", "Hana", "Amira", "Sara", "Yasmin", "Lina", "Dana", "Rania", "Dina", "Salma", "Rana", "Maya", "Nadia", "Leila", "Samira", "Jamila", "Huda", "Asma", "Farida", "Mona", "Nawal", "Reem", "Sana", "Dalia", "Ghada", "Lubna", "Suha"],
    last: ["Al-Ahmad", "Al-Hassan", "Al-Hussein", "Al-Ali", "Al-Omar", "Al-Ibrahim", "Al-Khalil", "Al-Rashid", "Al-Salem", "Al-Nasser", "Al-Mansour", "Al-Qadir", "Al-Sharif", "Al-Bakri", "Al-Fayed", "Al-Hashimi", "Al-Khatib", "Al-Masri", "Al-Najjar", "Al-Othman", "Al-Rashed", "Al-Sayed", "Al-Tamimi", "Al-Zahrani", "Al-Fahad", "Al-Ghamdi", "Al-Harbi", "Al-Maliki", "Al-Qasim", "Al-Thani", "Al-Sulaiman", "Al-Turki"],
  },
  Korean: {
    male: ["Minjun", "Seojun", "Dohyun", "Hajun", "Juwon", "Jihun", "Junwoo", "Siwoo", "Yejun", "Yuchan", "Taemin", "Jaemin", "Hyunwoo", "Donghyun", "Sungjin", "Woojin", "Seungmin", "Jungkook", "Taehyung", "Jimin", "Namjoon", "Yoongi", "Hoseok", "Seokjin", "Kangmin", "Insoo", "Byungho", "Changho", "Daewoo", "Eunwoo", "Gunwoo", "Heejun"],
    female: ["Jiwoo", "Seoyun", "Seonyu", "Hayun", "Chaeyoung", "Jiyun", "Sua", "Yuna", "Dahyun", "Eunji", "Haeun", "Inha", "Jieun", "Minjee", "Nayeon", "Soyeon", "Yeji", "Yerin", "Jihyo", "Soojin", "Minji", "Hyein", "Haerin", "Hanni", "Jisoo", "Jennie", "Rose", "Lisa", "Soeun", "Yujin", "Wonyoung", "Gaeul"],
    last: ["Kim", "Lee", "Park", "Choi", "Jung", "Kang", "Cho", "Yoon", "Jang", "Lim", "Han", "Oh", "Seo", "Shin", "Kwon", "Hwang", "Ahn", "Song", "Yoo", "Hong", "Moon", "Yang", "Bae", "Baek", "Heo", "Nam", "Sim", "Noh", "Ha", "Ryu", "Jeon", "Ko"],
  },
  African: {
    male: ["Kwame", "Kofi", "Chidi", "Emeka", "Oluwaseun", "Tendai", "Sipho", "Thabo", "Amari", "Jabari", "Mandla", "Obinna", "Udo", "Zuri", "Jelani", "Kalu", "Nnamdi", "Sekou", "Yaw", "Adebayo", "Chijioke", "Ifeanyi", "Dayo", "Folami", "Gbenga", "Idris", "Kamau", "Lateef", "Musa", "Nkosi", "Olusegun", "Tunde"],
    female: ["Amara", "Chioma", "Fatou", "Nia", "Zuri", "Aisha", "Abena", "Nkechi", "Adaeze", "Binta", "Chiamaka", "Efua", "Folake", "Ife", "Kaya", "Lewa", "Makena", "Nalini", "Obioma", "Sade", "Thandiwe", "Uyai", "Wangari", "Yetunde", "Zainab", "Adwoa", "Esi", "Ngozi", "Nneka", "Oluchi", "Tinuke", "Uzoma"],
    last: ["Okafor", "Mensah", "Nkrumah", "Mandela", "Osei", "Achebe", "Adeyemi", "Boateng", "Diop", "Eze", "Fofana", "Gueye", "Habimana", "Idowu", "Jalloh", "Kamara", "Larbi", "Mwangi", "Ndiaye", "Okonkwo", "Phiri", "Quartey", "Sow", "Toure", "Udoh", "Wanjiku", "Yeboah", "Zuma", "Asante", "Balogun", "Dlamini", "Ojo"],
  },
};

const ORIGINS: Origin[] = ["English", "Spanish", "Japanese", "Indian", "French", "Italian", "German", "Arabic", "Korean", "African"];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function RandomNameGenerator() {
  const [gender, setGender] = useState<Gender>("any");
  const [count, setCount] = useState("5");
  const [origin, setOrigin] = useState<Origin>("English");
  const [results, setResults] = useState<string[]>([]);

  const generate = useCallback(() => {
    const n = Math.min(20, Math.max(1, parseInt(count, 10) || 1));
    const data = NAMES[origin];
    const names: string[] = [];

    for (let i = 0; i < n; i++) {
      let pool: string[];
      if (gender === "male") pool = data.male;
      else if (gender === "female") pool = data.female;
      else pool = Math.random() > 0.5 ? data.male : data.female;

      const first = randomItem(pool);
      const last = randomItem(data.last);
      names.push(`${first} ${last}`);
    }

    setResults(names);
  }, [gender, count, origin]);

  const reset = () => {
    setGender("any");
    setCount("5");
    setOrigin("English");
    setResults([]);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(results.join("\n"));
  };

  return (
    <div>
      {/* Tool UI */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="rn-gender" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Gender
            </label>
            <select
              id="rn-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              <option value="any">Any</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label htmlFor="rn-count" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Number of Names
            </label>
            <input
              id="rn-count"
              type="number"
              min="1"
              max="20"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          <div>
            <label htmlFor="rn-origin" className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Origin / Style
            </label>
            <select
              id="rn-origin"
              value={origin}
              onChange={(e) => setOrigin(e.target.value as Origin)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            >
              {ORIGINS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={generate} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
            Generate Names
          </button>
          <button onClick={reset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
            Reset
          </button>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Generated Names</h3>
              <button onClick={copyAll} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">
                Copy All
              </button>
            </div>
            <div className="space-y-2">
              {results.map((name, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3 dark:bg-gray-800">
                  <span className="text-lg font-medium text-gray-900 dark:text-gray-100">{name}</span>
                  <button
                    onClick={() => navigator.clipboard.writeText(name)}
                    className="text-xs text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
                  >
                    Copy
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Select a gender preference: Male, Female, or Any for a random mix.</li>
            <li>Choose how many names to generate (1 to 20).</li>
            <li>Pick a cultural origin or style from the dropdown — options include English, Spanish, Japanese, Indian, French, Italian, German, Arabic, Korean, and African.</li>
            <li>Click Generate Names to create your list.</li>
            <li>Copy individual names or use Copy All to grab the entire list.</li>
          </ol>
        </div>
      </div>

      {/* About This Tool */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            The Random Name Generator creates realistic full names from 10 different cultural origins. Each origin includes over 30 first names per gender and over 30 last names, all sourced from popular baby name registries and census data. The names reflect common naming patterns in each culture — for example, Japanese names pair given names like Haruto and Sakura with common family names like Sato and Tanaka. This tool is useful for writers, game developers, UI mockup designers, and anyone who needs realistic placeholder names.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="space-y-4">
          {[
            { q: "Are these real names?", a: "Yes. All first and last names in the database are real names commonly found in their respective cultures. They are sourced from popular baby name lists and census records." },
            { q: "Can I get duplicate names?", a: "It is possible but unlikely. Names are randomly selected each time, so duplicates can occur by chance when generating many names." },
            { q: "Why do some cultures have different naming conventions?", a: "Naming conventions vary widely. For example, in many East Asian cultures the family name comes first, while in Western cultures the given name comes first. This tool always displays given name first for consistency." },
            { q: "Can I use these names in my project?", a: "Yes. These are common real-world names and cannot be copyrighted. However, be mindful of cultural sensitivity when using names from cultures other than your own." },
            { q: "How many unique combinations are possible?", a: "Each origin has 32+ first names per gender and 32+ last names, yielding over 1,000 unique male and 1,000 unique female name combinations per origin." },
            { q: "Will more origins be added?", a: "The tool currently covers 10 major cultural origins spanning six continents. Additional origins may be added in future updates." },
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <h3 className="font-medium text-gray-900 dark:text-gray-100">{item.q}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
