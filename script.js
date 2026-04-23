// Game State Management
let currentScore = 0;
let currentSceneId = 'start';

// DOM Elements
const scoreDisplay = document.getElementById('score-display');
const sceneEmoji = document.getElementById('scene-emoji');
const dialogueText = document.getElementById('dialogue-text');
const choicesContainer = document.getElementById('choices-container');
const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackMessage = document.getElementById('feedback-message');
const nextSceneBtn = document.getElementById('next-scene-btn');

// Scene Definitions (State Machine)
const scenes = {
    start: {
        emoji: '🏬',
        dialogue: 'Anda baru sampai di Pasar Mini untuk membeli barang. Anda melihat pekedai di kaunter.',
        choices: [
            {
                text: '🗣️ "Selamat pagi, pak cik!"',
                points: 10,
                feedbackTitle: 'Bagus!',
                feedbackMsg: 'Memberi salam adalah permulaan yang sangat baik dan bersopan santun.',
                nextScene: 'find_item'
            },
            {
                text: '🚶 Terus masuk tanpa bercakap apa-apa.',
                points: 0,
                feedbackTitle: 'Kurang Sopan',
                feedbackMsg: 'Adalah lebih baik jika kita senyum dan menyapa pekedai apabila masuk ke kedai.',
                nextScene: 'find_item'
            }
        ]
    },
    find_item: {
        emoji: '🛒',
        dialogue: 'Anda perlu mencari setin Milo. Anda pusing-pusing tapi tidak jumpa.',
        choices: [
            {
                text: '🗣️ "Pak cik, tumpang tanya, di mana letaknya Milo?"',
                points: 10,
                feedbackTitle: 'Hebat!',
                feedbackMsg: 'Bertanya dengan sopan adalah cara terbaik untuk meminta bantuan.',
                nextScene: 'bump'
            },
            {
                text: '😠 "Milo mana?! Susah betul nak cari barang!"',
                points: 0,
                feedbackTitle: 'Tidak Manis Dengar',
                feedbackMsg: 'Jangan cepat marah. Kita haruslah bertanya dengan lembut dan hormat.',
                nextScene: 'bump'
            }
        ]
    },
    bump: {
        emoji: '💥',
        dialogue: 'Semasa mencari barang, anda tidak sengaja terlanggar pelanggan lain di lorong yang sempit.',
        choices: [
            {
                text: '🗣️ "Minta maaf ya, encik. Saya tak sengaja."',
                points: 10,
                feedbackTitle: 'Sikap Terpuji!',
                feedbackMsg: 'Sentiasa memohon maaf apabila melakukan kesilapan atau terlanggar seseorang.',
                nextScene: 'price'
            },
            {
                text: '🙄 Buat tak tahu dan terus berjalan.',
                points: 0,
                feedbackTitle: 'Tindakan Salah',
                feedbackMsg: 'Jangan sombong. Kita perlu meminta maaf jika melakukan kesilapan.',
                nextScene: 'price'
            }
        ]
    },
    price: {
        emoji: '🏷️',
        dialogue: 'Anda jumpa roti, tetapi tiada tanda harga padanya.',
        choices: [
            {
                text: '🗣️ "Maaf, boleh saya tahu berapa harga roti ini?"',
                points: 10,
                feedbackTitle: 'Bagus!',
                feedbackMsg: 'Cara bertanya yang sangat sopan dan jelas.',
                nextScene: 'help_others'
            },
            {
                text: '🗣️ "Harga ni berapa?! Kenapa tak letak harga?!"',
                points: 0,
                feedbackTitle: 'Terlalu Kasar',
                feedbackMsg: 'Walaupun kedai buat silap, kita tetap perlu bercakap dengan sopan.',
                nextScene: 'help_others'
            }
        ]
    },
    help_others: {
        emoji: '👵',
        dialogue: 'Anda ternampak seorang mak cik tua tercicir barang dapurnya di lantai.',
        choices: [
            {
                text: '🤲 Tolong kutipkan dan berikan semula kepada mak cik itu.',
                points: 10,
                feedbackTitle: 'Mulianya Hati!',
                feedbackMsg: 'Membantu orang yang lebih tua adalah satu amalan yang sangat mulia.',
                nextScene: 'report_issue'
            },
            {
                text: '👀 Tengok sahaja dan biarkan mak cik itu kutip sendiri.',
                points: 0,
                feedbackTitle: 'Kurang Prihatin',
                feedbackMsg: 'Kita patut saling tolong-menolong, terutamanya kepada orang yang lebih tua.',
                nextScene: 'report_issue'
            }
        ]
    },
    report_issue: {
        emoji: '🥫',
        dialogue: 'Semasa di rak makanan dalam tin, anda terjumpa tin yang kemek teruk.',
        choices: [
            {
                text: '🗣️ "Pak cik, tin ini dah kemek. Saya letak di kaunter ya."',
                points: 10,
                feedbackTitle: 'Bagus!',
                feedbackMsg: 'Melaporkan kerosakan barang dengan baik dapat membantu kedai dan pelanggan lain.',
                nextScene: 'queue'
            },
            {
                text: '🤐 Sorokkan tin kemek itu di belakang tin lain.',
                points: 0,
                feedbackTitle: 'Tidak Jujur',
                feedbackMsg: 'Sebaiknya beritahu staf kedai supaya mereka boleh asingkan barang yang rosak.',
                nextScene: 'queue'
            }
        ]
    },
    queue: {
        emoji: '🧍‍♂️🧍‍♀️',
        dialogue: 'Anda mahu bayar di kaunter. Ada seseorang berdiri berhampiran kaunter.',
        choices: [
            {
                text: '🗣️ "Maaf, encik sedang beratur ke?"',
                points: 10,
                feedbackTitle: 'Sangat Sopan!',
                feedbackMsg: 'Bertanya dahulu mengelakkan kita daripada memotong barisan orang lain.',
                nextScene: 'short_cash'
            },
            {
                text: '🚶 Terus potong masuk ke hadapan kaunter.',
                points: 0,
                feedbackTitle: 'Biadap',
                feedbackMsg: 'Memotong barisan adalah perbuatan yang tidak sabar dan tidak menghormati orang lain.',
                nextScene: 'short_cash'
            }
        ]
    },
    short_cash: {
        emoji: '👛',
        dialogue: 'Semasa nak bayar, anda perasan duit anda tidak cukup untuk semua barang.',
        choices: [
            {
                text: '🗣️ "Maaf, pak cik. Duit saya tak cukup. Boleh saya pulangkan biskut ini?"',
                points: 10,
                feedbackTitle: 'Jujur & Sopan',
                feedbackMsg: 'Menyatakan masalah dengan jujur dan meminta maaf adalah cara penyelesaian terbaik.',
                nextScene: 'cashier'
            },
            {
                text: '🏃 Tinggalkan semua barang di kaunter dan lari keluar.',
                points: 0,
                feedbackTitle: 'Tidak Bertanggungjawab',
                feedbackMsg: 'Jangan lari. Lebih baik beritahu perkara sebenar, pekedai pasti faham.',
                nextScene: 'cashier'
            }
        ]
    },
    cashier: {
        emoji: '💵',
        dialogue: 'Urusan bayaran telah selesai dan bakinya sudah dipulangkan.',
        choices: [
            {
                text: '🗣️ "Terima kasih, pak cik!"',
                points: 10,
                feedbackTitle: 'Sempurna!',
                feedbackMsg: 'Mengucapkan "Terima kasih" menunjukkan anda menghargai perkhidmatan mereka.',
                nextScene: 'exit'
            },
            {
                text: '💸 Ambil baki dan terus pusing badan.',
                points: 0,
                feedbackTitle: 'Ada Yang Kurang...',
                feedbackMsg: 'Kita terlupa sesuatu. Ucapan terima kasih amat penting selepas berurus niaga.',
                nextScene: 'exit'
            }
        ]
    },
    exit: {
        emoji: '👋',
        dialogue: 'Anda kini berada di pintu keluar Pasar Mini.',
        choices: [
            {
                text: '🗣️ "Saya balik dulu ya. Assalamualaikum/Selamat tinggal!"',
                points: 10,
                feedbackTitle: 'Penutup Yang Baik',
                feedbackMsg: 'Memberi ucapan perpisahan akan menggembirakan hati pekedai.',
                nextScene: 'end'
            },
            {
                text: '🚪 Keluar terus tanpa pandang belakang.',
                points: 0,
                feedbackTitle: 'Sedikit Mengecewakan',
                feedbackMsg: 'Satu ucapan selamat tinggal yang ringkas sudah memadai untuk menunjukkan budi bahasa.',
                nextScene: 'end'
            }
        ]
    },
    end: {
        emoji: '🌟',
        dialogue: 'Tahniah! Anda telah selesai membeli belah di Pasar Mini.',
        choices: [
            {
                text: '🔄 Main Semula',
                points: 0,
                feedbackTitle: '',
                feedbackMsg: '',
                nextScene: 'start',
                isReset: true
            }
        ]
    }
};

// Initialize Game
function initGame() {
    currentScore = 0;
    updateScoreDisplay();
    loadScene('start');
}

// Load a Scene
function loadScene(sceneId) {
    const scene = scenes[sceneId];
    if (!scene) return;

    currentSceneId = sceneId;
    
    // Update UI
    sceneEmoji.textContent = scene.emoji;
    dialogueText.textContent = scene.dialogue;
    
    // Clear choices
    choicesContainer.innerHTML = '';

    // Create choice buttons
    scene.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        
        btn.onclick = () => handleChoice(choice);
        
        choicesContainer.appendChild(btn);
    });
}

// Handle User Choice
function handleChoice(choice) {
    if (choice.isReset) {
        initGame();
        return;
    }

    // Update Score
    currentScore += choice.points;
    updateScoreDisplay();

    // Show Feedback Overlay
    showFeedback(choice);
}

// Update Score Display
function updateScoreDisplay() {
    scoreDisplay.textContent = currentScore;
    
    // Optional: Add a little animation class
    scoreDisplay.style.transform = 'scale(1.5)';
    scoreDisplay.style.color = '#ffeb3b';
    setTimeout(() => {
        scoreDisplay.style.transform = 'scale(1)';
        scoreDisplay.style.color = 'inherit';
    }, 300);
}

// Show Feedback Overlay
function showFeedback(choice) {
    feedbackTitle.textContent = choice.feedbackTitle;
    feedbackMessage.textContent = choice.feedbackMsg;
    
    // Determine style based on points (assuming > 0 is correct/good)
    feedbackOverlay.className = 'feedback-overlay'; // Reset classes
    if (choice.points > 0) {
        feedbackOverlay.classList.add('correct');
        feedbackTitle.textContent = '⭐ ' + choice.feedbackTitle;
    } else {
        feedbackOverlay.classList.add('incorrect');
        feedbackTitle.textContent = '💡 ' + choice.feedbackTitle;
    }

    // Set next scene action
    nextSceneBtn.onclick = () => {
        feedbackOverlay.classList.add('hidden');
        loadScene(choice.nextScene);
    };

    // Display overlay
    feedbackOverlay.classList.remove('hidden');
}

// Start the game when the page loads
window.addEventListener('DOMContentLoaded', initGame);
