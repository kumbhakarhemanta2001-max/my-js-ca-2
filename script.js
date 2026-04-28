 var qData = [
  { 
    q: "2027 সালের পর রাজনীতি থেকে সরে দাঁড়ানোর ঘোষণা দিয়েছেন কে?", 
    a: "Emmanuel Macron", 
    opts: ["Olaf Scholz", "Emmanuel Macron", "Justin Trudeau", "Joe Biden"] 
  },
  { 
    q: "Emmanuel Macron কোন দেশের রাষ্ট্রপতি?", 
    a: "France", 
    opts: ["Germany", "Italy", "France", "Spain"] 
  },
  { 
    q: "‘Mushroom Mission’ ₹13,000 কোটির প্রকল্পটি কোন রাজ্যে চালু হয়েছে?", 
    a: "Andhra Pradesh", 
    opts: ["Telangana", "Karnataka", "Tamil Nadu", "Andhra Pradesh"] 
  },
  { 
    q: "Mushroom Mission-এর মূল উদ্দেশ্য কী?", 
    a: "কৃষকদের আয় বৃদ্ধি", 
    opts: ["IT sector উন্নয়ন", "কৃষকদের আয় বৃদ্ধি", "পর্যটন উন্নয়ন", "শিল্পায়ন বৃদ্ধি"] 
  },
  { 
    q: "Andhra Pradesh High Court-এর প্রথম মহিলা Chief Justice কে?", 
    a: "Lisa Gill", 
    opts: ["Lisa Gill", "Indira Banerjee", "Hima Kohli", "BV Nagarathna"] 
  },
  { 
    q: "Sun Pharma কোন কোম্পানিকে অধিগ্রহণের উদ্যোগ নিয়েছে?", 
    a: "Organon", 
    opts: ["Pfizer", "Moderna", "Organon", "Novartis"] 
  },
  { 
    q: "Sun Pharma–Organon চুক্তির মূল্য কত?", 
    a: "$11.75 Billion", 
    opts: ["$5 Billion", "$8.5 Billion", "$15 Billion", "$11.75 Billion"] 
  },
  { 
    q: "Vikram-1 রকেটটি কোন কোম্পির তৈরি?", 
    a: "Skyroot Aerospace", 
    opts: ["ISRO", "Skyroot Aerospace", "DRDO", "HAL"] 
  },
  { 
    q: "Vikram-1 কোন ক্ষেত্রে ব্যবহৃত হবে?", 
    a: "Satellite launch", 
    opts: ["Satellite launch", "Defence missile", "Nuclear testing", "Aviation"] 
  },
  { 
    q: "DRDO সম্প্রতি কী উন্মোচন করেছে?", 
    a: "Armoured platforms", 
    opts: ["Submarine", "Fighter jet", "Armoured platforms", "Satellite"] 
  },
  { 
    q: "DRDO-এর পূর্ণরূপ কী?", 
    a: "Defence Research and Development Organisation", 
    opts: ["Defence Research and Development Organisation", "Department of Raksha Development Office", "Defence Research Department Office", "Development Research Defence Organisation"] 
  },
  { 
    q: "Delhi Metro International Limited-এর প্রথম CEO কে?", 
    a: "Sanjay Jamuar", 
    opts: ["V.K. Singh", "Sanjay Jamuar", "E. Sreedharan", "Anil Kumar"] 
  },
  { 
    q: "Delhi Metro International Limited কোন সংস্থার অন্তর্গত?", 
    a: "DMRC", 
    opts: ["Indian Railways", "Metro India Ltd", "NITI Aayog", "DMRC"] 
  },
  { 
    q: "Raghu Rai কোন ক্ষেত্রে বিখ্যাত ছিলেন?", 
    a: "ফটোগ্রাফি", 
    opts: ["সাহিত্য", "সঙ্গীত", "ফটোগ্রাফি", "বিজ্ঞান"] 
  },
  { 
    q: "WWF কোন ক্ষেত্রে কাজ করে?", 
    a: "Environment conservation", 
    opts: ["Banking", "Environment conservation", "Space research", "Education"] 
  },
  { 
    q: "N. Alim Yusuf কোন কারণে সম্মানিত হয়েছেন?", 
    a: "AI-based conservation app", 
    opts: ["AI-based conservation app", "Medical research", "Space mission", "Defence innovation"] 
  },
  { 
    q: "London Marathon 2026-এ sub-2 hour রেকর্ড গড়েছেন কে?", 
    a: "Sebastian Sawe", 
    opts: ["Eliud Kipchoge", "Kenenisa Bekele", "Sebastian Sawe", "Mo Farah"] 
  },
  { 
    q: "Sebastian Sawe কোন দেশের অ্যাথলিট?", 
    a: "Kenya", 
    opts: ["Ethiopia", "Kenya", "USA", "UK"] 
  },
  { 
    q: "২০২৬ সালে লন্ডন ম্যারাথনে কোন জুতো প্রযুক্তি নিয়ে বিতর্ক তৈরি হয়েছিল?", 
    a: "Carbon-plated supershoes", 
    opts: ["Air-cushion technology", "Carbon-plated supershoes", "Spike technology", "Barefoot design"] 
  },
  { 
    q: "সেবাস্টিয়ান সাওয়ে লন্ডন ম্যারাথনে কত সময়ের রেকর্ড করেন?", 
    a: "Under 2 hours", 
    opts: ["Under 2 hours", "2 hours 5 mins", "2 hours 10 mins", "1 hour 50 mins"] 
  }
];
var curQ = 0, userScore = 0, qTimer, secLeft = 15;

function beginQuizNow() {
    document.getElementById("start-area").style.display = "none";
    document.getElementById("quiz-main-container").style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    if (curQ >= qData.length) { showResult(); return; }
    secLeft = 15;
    document.getElementById("timer-box").innerHTML = secLeft;
    document.getElementById("quiz-progress").innerHTML = "প্রশ্ন: " + (curQ + 1) + "/" + qData.length;
    document.getElementById("main-q-text").innerHTML = qData[curQ].q;
    
    var optsHtml = "";
    qData[curQ].opts.forEach(opt => {
        optsHtml += `<button class="opt-btn" onclick="checkAnswer(this, '${opt}')">${opt}</button>`;
    });
    document.getElementById("main-opt-container").innerHTML = optsHtml;
    startTimer();
}

function startTimer() {
    clearInterval(qTimer);
    qTimer = setInterval(() => {
        secLeft--;
        document.getElementById("timer-box").innerHTML = secLeft;
        if (secLeft <= 0) { 
            clearInterval(qTimer);
            checkAnswer(null, ""); 
        }
    }, 1000);
}

function checkAnswer(btn, selected) {
    clearInterval(qTimer);
    var correct = qData[curQ].a.trim();
    var btns = document.getElementsByClassName("opt-btn");
    
    
    for (let b of btns) {
        b.disabled = true;
        if (b.innerText.trim() === correct) {
            b.classList.add("correct-ans");
        }
    }

    
    if (selected.trim() === correct) {
        userScore++;
        document.getElementById("score-val").innerText = userScore;
    } else if (btn) {
        btn.classList.add("wrong-ans");
    }

    curQ++;
    setTimeout(loadQuestion, 1500);
}

function showResult() {
    document.getElementById("question-area").style.display = "none";
    document.getElementById("result-area").style.display = "block";
    
    var finalScore = userScore;
    var totalQ = qData.length;
    var feedback = "";
    var color = "";

    
    if (finalScore === totalQ) {
        feedback = "Outstanding! 🌟";
        color = "#388e3c";
    } else if (finalScore >= totalQ * 0.8) {
        feedback = "Very Good! 👏";
        color = "#0d47a1";
    } else if (finalScore >= totalQ * 0.5) {
        feedback = "Good! 👍";
        color = "#f57c00";
    } else {
        feedback = "Need More Practice! 📚";
        color = "#d32f2f";
    }

    document.getElementById("res-score").innerHTML = `
        <div style="color: ${color}; font-weight: bold; margin-bottom: 10px;">${feedback}</div>
        <div style="font-size: 2.5rem;">${finalScore} / ${totalQ}</div>
    `;
}