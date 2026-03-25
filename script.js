const messages = [
  {
    short: "يا ماما شيماء، أنتِ أحلى ماما وأخف روح في الدنيا كلها.",
    long: "بصراحة كده يا ماما، وجودك لوحده كفاية يخلي أي يوم وحش يبقى ألطف. أنتِ الحنية والضحكة والدنيا لما تروق."
  },
  {
    short: "ربنا يخليكي لينا، لأن البيت من غيرك بيبقى عامل زي الواي فاي لما يفصل.",
    long: "أنتِ النظام، والهدوء، والإنقاذ السريع، وحتى الضحكة اللي بتتقال في وقتها. ربنا يخليكي أحلى حاجة في البيت."
  },
  {
    short: "أنتِ رزق كبير، وكمان بطلة العالم في الاحتواء وفهمي من وشي.",
    long: "من غير ما أتكلم كتير، أنتِ دايمًا فاهماني ولاحقاني وواقفالي في الضهر. ودي لوحدها بطولة مش سهلة."
  },
  {
    short: "كل سنة وأنتِ الحب والراحة واللمة الحلوة اللي بتحلي أي يوم.",
    long: "كل تفصيلة حلوة في البيت غالبًا وراها أنتِ. وحتى لما تزعلي، الزعل نفسه بيبقى فيه حنية. ودي محدش يعرف يعملها غيرك."
  },
  {
    short: "بحبك جدًا يا ماما شيماء، وده تصريح رسمي لا رجعة فيه.",
    long: "عيد الأم جاي يقول حاجة واحدة بس: أنتِ غالية جدًا، ومفيش هدية تكفيك، بس فيه حب كبير جدًا ليكِ من القلب."
  }
];

const liveMessage = document.getElementById("liveMessage");
const mainMessage = document.getElementById("mainMessage");
const changeButton = document.getElementById("changeMessage");
const toggleMusicButton = document.getElementById("toggleMusic");
const heartArt = document.querySelector(".heart-art");
const messagePanel = document.querySelector(".message-panel");
const bgMusic = document.getElementById("bgMusic");

let currentIndex = 0;
let typingTimer;

function typeMessage(text, element) {
  clearInterval(typingTimer);
  element.textContent = "";
  element.classList.add("is-typing");

  let index = 0;

  typingTimer = setInterval(() => {
    element.textContent += text.charAt(index);
    index += 1;

    if (index >= text.length) {
      clearInterval(typingTimer);
      element.classList.remove("is-typing");
    }
  }, 34);
}

function triggerVisualShift() {
  heartArt?.classList.remove("heart-shift");
  messagePanel?.classList.remove("message-shift");

  void heartArt?.offsetWidth;
  void messagePanel?.offsetWidth;

  heartArt?.classList.add("heart-shift");
  messagePanel?.classList.add("message-shift");
}

function updateMessage(index) {
  const current = messages[index];
  typeMessage(current.short, liveMessage);
  mainMessage.textContent = current.long;
  triggerVisualShift();
}

changeButton?.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % messages.length;
  updateMessage(currentIndex);
});

toggleMusicButton?.addEventListener("click", async () => {
  if (!bgMusic) {
    return;
  }

  try {
    if (!bgMusic.querySelector("source")?.getAttribute("src")) {
      toggleMusicButton.textContent = "حط ملف song.mp3.wav";
      return;
    }

    if (!bgMusic.paused) {
      bgMusic.pause();
      toggleMusicButton.textContent = "تشغيل الأغنية";
      return;
    }

    await bgMusic.play();
    toggleMusicButton.textContent = "إيقاف الأغنية";
  } catch (error) {
    toggleMusicButton.textContent = "حط ملف song.mp3.wav";
  }
});

bgMusic?.addEventListener("ended", () => {
  toggleMusicButton.textContent = "تشغيل الأغنية";
});

updateMessage(0);
