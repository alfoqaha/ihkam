let hifzTableRendered = false;
let audioTableRendered = false;

function toggleSection(id) {
  document.querySelectorAll('.hidden-section').forEach(sec => sec.style.display = 'none');
  const section = document.getElementById(id);
  if (!section) return;

  section.style.display = 'block';
  window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });

  // ✅ عرض جدول الحفظ
  if (id === 'hifzTable') {
    setTimeout(() => {
      if (!hifzTableRendered && typeof renderGlobalHifzTable === 'function') {
        renderGlobalHifzTable();
        hifzTableRendered = true;
      }
    }, 100);
  }

  // ✅ عرض الاستماع والتلاوات
  if (id === 'audioSection') {
    if (typeof generateAudioTable === 'function') generateAudioTable();
    setTimeout(() => {
      if (!audioTableRendered && typeof renderGlobalAudioTable === 'function') {
        renderGlobalAudioTable();
        audioTableRendered = true;
      }
    }, 100);
  }

  // ✅ عرض تقييم المقرئ
  if (id === 'ratingSection' && typeof renderReciterRatingList === 'function') {
    renderReciterRatingList();
  }
}


import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const SUPABASE_URL = "https://fibxxjujjxninnzmytky.supabase.co";
const SUPABASE_KEY = "sb_publishable_-SJW3zgWtPxaunyZff_Hug_oBc3HMZ6";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);







function logout() { // دالة تسجيل الخروج
  alert(' تم تسجيل الخروج بنجاح.'); // رسالة تأكيد
  window.location.href = 'ihkam_login.html'; // إعادة التوجيه إلى صفحة تسجيل الدخول
}
async function updateProgressBar() {
  const checkboxes = document.querySelectorAll('#hifzTable input[type="checkbox"]');
  const checked = document.querySelectorAll('#hifzTable input[type="checkbox"]:checked');
  const percent = Math.round((checked.length / checkboxes.length) * 100);

  const progressBar = document.getElementById('progress-bar-fill');
  const progressText = document.getElementById('progress-percent');
  if (progressBar) progressBar.style.width = percent + '%';
  if (progressText) progressText.textContent = percent + '%';

  // ✅ تحديث Supabase بالحالة الجديدة
  const studentId = localStorage.getItem("user_id");

  for (const checkbox of checkboxes) {
    const tr = checkbox.closest("tr");
    const surah_name = tr.children[0].textContent.trim();
    const ayah_range = tr.children[1].textContent.trim();
    const memorized = checkbox.checked;

    await supabase
      .from("hifz_tables")
      .update({ memorized })
      .eq("user_id", studentId)
      .eq("surah_name", surah_name)
      .eq("ayah_range", ayah_range);
  }
}
document.addEventListener("DOMContentLoaded", async () => {
  const table = document.getElementById("hifzTable");
  if (!table) return;

  const checkboxes = table.querySelectorAll("input[type='checkbox']");
  const userId = localStorage.getItem("user_id");

  if (!userId) return;

  try {
    const { data: hifzData, error } = await supabase
      .from("hifz_tables")
      .select("*")
      .eq("user_id", userId);

    if (error) throw error;

    checkboxes.forEach(cb => {
      const surah = cb.dataset.surah;
      const range = cb.dataset.range;

      const match = hifzData.find(row => row.surah_name === surah && row.ayah_range === range);
      if (match) cb.checked = match.memorized;

      cb.addEventListener("change", async () => {
        const memorized = cb.checked;

        try {
          const { data: existing } = await supabase
            .from("hifz_tables")
            .select("id")
            .eq("user_id", userId)
            .eq("surah_name", surah)
            .eq("ayah_range", range)
            .maybeSingle();

          if (existing) {
            await supabase
              .from("hifz_tables")
              .update({ memorized })
              .eq("id", existing.id);
          } else {
            await supabase
              .from("hifz_tables")
              .insert([{ user_id: userId, surah_name: surah, ayah_range: range, memorized }]);
          }

          updateProgressBar();
        } catch (err) {
          console.error("❌ فشل في حفظ الحفظ:", err.message);
        }
      });
    });

    updateProgressBar();
  } catch (err) {
    console.error("❌ خطأ أثناء تحميل الحفظ:", err.message);
  }


});

//  قائمة سور جزء عم
const surahs = [
  { name: "سورة النبأ", num: "078" }, { name: "سورة النازعات", num: "079" }, { name: "سورة عبس", num: "080" },
  { name: "سورة التكوير", num: "081" }, { name: "سورة الانفطار", num: "082" }, { name: "سورة المطففين", num: "083" },
  { name: "سورة الانشقاق", num: "084" }, { name: "سورة البروج", num: "085" }, { name: "سورة الطارق", num: "086" },
  { name: "سورة الأعلى", num: "087" }, { name: "سورة الغاشية", num: "088" }, { name: "سورة الفجر", num: "089" },
  { name: "سورة البلد", num: "090" }, { name: "سورة الشمس", num: "091" }, { name: "سورة الليل", num: "092" },
  { name: "سورة الضحى", num: "093" }, { name: "سورة الشرح", num: "094" }, { name: "سورة التين", num: "095" },
  { name: "سورة العلق", num: "096" }, { name: "سورة القدر", num: "097" }, { name: "سورة البينة", num: "098" },
  { name: "سورة الزلزلة", num: "099" }, { name: "سورة العاديات", num: "100" }, { name: "سورة القارعة", num: "101" },
  { name: "سورة التكاثر", num: "102" }, { name: "سورة العصر", num: "103" }, { name: "سورة الهمزة", num: "104" },
  { name: "سورة الفيل", num: "105" }, { name: "سورة قريش", num: "106" }, { name: "سورة الماعون", num: "107" },
  { name: "سورة الكوثر", num: "108" }, { name: "سورة الكافرون", num: "109" }, { name: "سورة النصر", num: "110" },
  { name: "سورة المسد", num: "111" }, { name: "سورة الإخلاص", num: "112" }, { name: "سورة الفلق", num: "113" },
  { name: "سورة الناس", num: "114" }
];
//  روابط التلاوات
const reciters = {
  maher: "https://server12.mp3quran.net/maher/",
  ajm: "https://server10.mp3quran.net/ajm/",
  afasy: "https://server8.mp3quran.net/afs/",
  minshawi: "https://server10.mp3quran.net/minsh/",
  shatri: "https://server11.mp3quran.net/shatri/",
  dossari: "https://server11.mp3quran.net/yasser/",
  idrees: "https://server12.mp3quran.net/abkr/"
  
};
async function generateAudioTable() {
  const reciter = document.querySelector('input[name="reciter"]:checked')?.value;
  if (!reciter || !reciters[reciter]) {
    console.warn("⚠️ لم يتم اختيار مقرئ صحيح.");
    return;
  }

  const baseUrl = reciters[reciter];
  const tableBody = document.getElementById("suraTable");
  if (!tableBody) return;

  tableBody.innerHTML = "";

  surahs.forEach(surah => {
    const num = surah.num;
    const url = `${baseUrl}${num}.mp3`;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${surah.name}</td>
      <td><button onclick="playAudio('${url}')">استمع</button></td>
    `;
    tableBody.appendChild(tr);
  });
}


async function renderGlobalHifzTable() {
  const originalTable = document.getElementById("hifzTable");
  if (!originalTable) return;

  // ✅ تفقد إذا الجدول موجود مسبقًا لتجنب التكرار
  if (document.getElementById("globalHifzTable")) return;

  // ✅ إنشاء جدول جديد بنفس التنسيق
  const table = document.createElement("table");
  table.id = "globalHifzTable";
  table.className = "styled-table";
  table.style.marginTop = "30px";

  table.innerHTML = `
    <thead>
      <tr><th>السورة</th><th>الآيات</th><th>تم الحفظ؟</th></tr>
    </thead>
    <tbody id="global-hifz-body"></tbody>
  `;

  // ✅ إدراج الجدول الجديد بعد الجدول الأصلي مباشرة
  const baseTable = originalTable.querySelector("table");
  if (baseTable) {
    baseTable.insertAdjacentElement("afterend", table);
  } else {
    console.warn("⚠️ لم يتم العثور على الجدول الأساسي داخل hifzTable.");
    return;
  }

  const body = table.querySelector("tbody");

  try {
    const { data, error } = await supabase
      .from("hifz_tables")
      .select("*")
      .eq("is_global", true);

    if (error) throw error;

    data.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${row.surah_name}</td>
        <td>${row.ayah_range}</td>
        <td><input type="checkbox" disabled ${row.memorized ? "checked" : ""}></td>
      `;
      body.appendChild(tr);
    });
  } catch (err) {
    console.error("❌ فشل جلب جدول الحفظ العام:", err.message);
  }
}



async function renderGlobalAudioTable() {
  const originalTable = document.getElementById("suraTable");
  if (!originalTable) return;

  // ✅ تفقد إذا الجدول موجود مسبقًا لتجنب التكرار
  if (document.getElementById("globalAudioTable")) return;

  // ✅ إنشاء جدول جديد مستقل بنفس التنسيق
  const globalTable = document.createElement("table");
  globalTable.id = "globalAudioTable";
  globalTable.className = "styled-table";
  globalTable.style.marginTop = "30px";
  globalTable.innerHTML = `
    <thead>
      <tr><th>السورة</th><th>الاستماع</th></tr>
    </thead>
    <tbody id="global-audio-body"></tbody>
  `;

  // ✅ إضافته داخل قسم الاستماع وليس داخل الجدول الحالي
  const parent = document.getElementById("audioSection");
  parent.appendChild(globalTable);

  const body = globalTable.querySelector("tbody");
  try {
    const { data, error } = await supabase
      .from("audio_library")
      .select("*")
      .eq("is_global", true);

    if (error) throw error;

    data.forEach(entry => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${entry.surah_name}</td>
        <td><button onclick="playAudio('${entry.audio_url}')">استمع</button></td>
      `;
      body.appendChild(tr);
    });
  } catch (err) {
    console.error("❌ فشل تحميل جدول التلاوات العامة:", err.message);
    body.innerHTML = `<tr><td colspan="2">❌ لم يتم تحميل التلاوات.</td></tr>`;
  }
}





// تشغيل التلاوة
function playAudio(url) {
  const audio = document.getElementById("audioPlayer"); // الوصول إلى عنصر مشغل الصوت
  audio.src = url; // تعيين رابط التلاوة كمصدر للصوت
  audio.play(); // تشغيل التلاوة
}


// إعادة توليد الجدول عند تغيير القارئ
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('input[name="reciter"]').forEach(radio => { // استهداف كل خيارات الراديو الخاصة بالمقرئين
    radio.addEventListener("change", generateAudioTable); // عند تغيير القارئ يتم توليد الجدول الجديد
  });
});

//  أسئلة الاختبار)
  const quizQuestions = [
    {
      question: "أكمل: (عم يتساءلون)",
      options: ["عن النبإ العظيم", "الذي هم فيه مختلفون", "كلا سيعلمون", "ثم كلا سيعلمون"],
      answer: "عن النبإ العظيم"
    },
    {
      question: "أكمل: (والنازعات غرقا)",
      options: ["والناشطات نشطا", "والسابحات سبحا", "فالسابقات سبقا", "فالمدبرات أمرا"],
      answer: "والناشطات نشطا"
    },
    {
      question: "أكمل: (عبس وتولى)",
      options: ["أن جاءه الأعمى", "وما يدريك لعله يزكى", "أو يذكر فتنفعه الذكرى", "أما من استغنى"],
      answer: "أن جاءه الأعمى"
    },
    {
      question: "أكمل: (إذا الشمس كورت)",
      options: ["وإذا النجوم انكدرت", "وإذا الجبال سيرت", "وإذا العشار عطلت", "وإذا الوحوش حشرت"],
      answer: "وإذا النجوم انكدرت"
    },
    {
      question: "أكمل: (إذا السماء انفطرت)",
      options: ["وإذا الكواكب انتثرت", "وإذا البحار فجرت", "وإذا القبور بعثرت", "علمت نفس ما قدمت وأخرت"],
      answer: "وإذا الكواكب انتثرت"
    },
    {
      question: "أكمل: (ويل للمطففين)",
      options: ["الذين إذا اكتالوا على الناس يستوفون", "وإذا كالوهم أو وزنوهم يخسرون", "ألا يظن أولئك أنهم مبعوثون", "ليوم عظيم"],
      answer: "الذين إذا اكتالوا على الناس يستوفون"
    },
    {
      question: "أكمل: (إذا السماء انشقت)",
      options: ["وأذنت لربها وحقت", "وإذا الأرض مدت", "وألقت ما فيها وتخلت", "وأذنت لربها وحقت"],
      answer: "وأذنت لربها وحقت"
    },
    {
      question: "أكمل: (والسماء ذات البروج)",
      options: ["واليوم الموعود", "وشاهد ومشهود", "قتل أصحاب الأخدود", "النار ذات الوقود"],
      answer: "واليوم الموعود"
    },
    {
      question: "أكمل: (والسماء والطارق)",
      options: ["وما أدراك ما الطارق", "النجم الثاقب", "إن كل نفس لما عليها حافظ", "فلينظر الإنسان مم خلق"],
      answer: "وما أدراك ما الطارق"
    },
    {
      question: "أكمل: (سبح اسم ربك الأعلى)",
      options: ["الذي خلق فسوى", "والذي قدر فهدى", "والذي أخرج المرعى", "فجعله غثاء أحوى"],
      answer: "الذي خلق فسوى"
    },
    {
      question: "أكمل: (هل أتاك حديث الغاشية)",
      options: ["وجوه يومئذ خاشعة", "عاملة ناصبة", "تصلى ناراً حامية", "تسقى من عين آنية"],
      answer: "وجوه يومئذ خاشعة"
    },
    {
      question: "أكمل: (والفجر)",
      options: ["وليال عشر", "والشفع والوتر", "والليل إذا يسر", "هل في ذلك قسم لذي حجر"],
      answer: "وليال عشر"
    },
    {
      question: "أكمل: (لا أقسم بهذا البلد)",
      options: ["وأنت حل بهذا البلد", "ووالد وما ولد", "لقد خلقنا الإنسان في كبد", "أيحسب أن لن يقدر عليه أحد"],
      answer: "وأنت حل بهذا البلد"
    },
    {
      question: "أكمل: (والشمس وضحاها)",
      options: ["والقمر إذا تلاها", "والنهار إذا جلاها", "والليل إذا يغشاها", "والسماء وما بناها"],
      answer: "والقمر إذا تلاها"
    },
    {
      question: "أكمل: (والليل إذا يغشى)",
      options: ["والنهار إذا تجلى", "وما خلق الذكر والأنثى", "إن سعيكم لشتى", "فأما من أعطى واتقى"],
      answer: "والنهار إذا تجلى"
    },
    {
      question: "أكمل: (والضحى)",
      options: ["والليل إذا سجى", "ما ودعك ربك وما قلى", "وللآخرة خير لك من الأولى", "ولسوف يعطيك ربك فترضى"],
      answer: "والليل إذا سجى"
    },
    {
      question: "أكمل: (ألم نشرح لك صدرك)",
      options: ["ووضعنا عنك وزرك", "الذي أنقض ظهرك", "ورفعنا لك ذكرك", "فإن مع العسر يسرا"],
      answer: "ووضعنا عنك وزرك"
    },
    {
      question: "أكمل: (والتين والزيتون)",
      options: ["وطور سنين", "وهذا البلد الأمين", "لقد خلقنا الإنسان في أحسن تقويم", "ثم رددناه أسفل سافلين"],
      answer: "وطور سنين"
    },
    {
      question: "أكمل: (اقرأ باسم ربك الذي خلق)",
      options: ["خلق الإنسان من علق", "اقرأ وربك الأكرم", "الذي علم بالقلم", "علم الإنسان ما لم يعلم"],
      answer: "خلق الإنسان من علق"
    },
    {
      question: "أكمل: (إنا أنزلناه في ليلة القدر)",
      options: ["وما أدراك ما ليلة القدر", "ليلة القدر خير من ألف شهر", "تنزل الملائكة والروح فيها", "بإذن ربهم من كل أمر"],
      answer: "وما أدراك ما ليلة القدر"
    },

    {
      question: "أكمل: (لم يكن الذين كفروا من أهل الكتاب)",
      options: ["والمشركين منفكين", "عن ما جاءهم البينة", "حتى تأتيهم البينة", "حتى إذا جاؤوها"],
      answer: "حتى تأتيهم البينة"
    },
    {
      question: "أكمل: (إذا زلزلت الأرض زلزالها)",
      options: ["وأخرجت الأرض أثقالها", "وقال الإنسان ما لها", "يومئذ تحدث أخبارها", "إن ربك كان بها خبيرا"],
      answer: "وأخرجت الأرض أثقالها"
    },
    {
      question: "أكمل: (والعاديات ضبحا)",
      options: ["فالموريات قدحا", "فالمغيرات صبحا", "فأثرن به نقعا", "فوسطن به جمعا"],
      answer: "فالموريات قدحا"
    },
    {
      question: "أكمل: (القارعة)",
      options: ["ما القارعة", "وما أدراك ما القارعة", "يوم يكون الناس كالفراش المبثوث", "وتكون الجبال كالعهن المنفوش"],
      answer: "ما القارعة"
    },
    {
      question: "أكمل: (ألهاكم التكاثر)",
      options: ["حتى زرتم المقابر", "كلا سوف تعلمون", "ثم كلا سوف تعلمون", "كلا لو تعلمون علم اليقين"],
      answer: "حتى زرتم المقابر"
    },
    {
      question: "أكمل: (والعصر)",
      options: ["إن الإنسان لفي خسر", "إلا الذين آمنوا", "وعملوا الصالحات", "وتواصوا بالحق"],
      answer: "إن الإنسان لفي خسر"
    },
    {
      question: "أكمل: (ويل لكل همزة لمزة)",
      options: ["الذي جمع مالا وعدده", "يحسب أن ماله أخلده", "كلا لينبذن في الحطمة", "وما أدراك ما الحطمة"],
      answer: "الذي جمع مالا وعدده"
    },
    {
      question: "أكمل: (ألم تر كيف فعل ربك بأصحاب الفيل)",
      options: ["ألم يجعل كيدهم في تضليل", "وأرسل عليهم طيراً أبابيل", "ترميهم بحجارة من سجيل", "فجعلهم كعصف مأكول"],
      answer: "ألم يجعل كيدهم في تضليل"
    },
    {
      question: "أكمل: (لإيلاف قريش)",
      options: ["إيلافهم رحلة الشتاء والصيف", "فليعبدوا رب هذا البيت", "الذي أطعمهم من جوع", "وآمنهم من خوف"],
      answer: "إيلافهم رحلة الشتاء والصيف"
    },
    {
      question: "أكمل: (أرأيت الذي يكذب بالدين)",
      options: ["فذلك الذي يدع اليتيم", "ولا يحض على طعام المسكين", "فويل للمصلين", "الذين هم عن صلاتهم ساهون"],
      answer: "فذلك الذي يدع اليتيم"
    },
    {
      question: "أكمل: (إنا أعطيناك الكوثر)",
      options: ["فصل لربك وانحر", "إن شانئك هو الأبتر", "الذي أطعمهم من جوع", "فليعبدوا رب هذا البيت"],
      answer: "فصل لربك وانحر"
    },
    {
      question: "أكمل: (قل يا أيها الكافرون)",
      options: ["لا أعبد ما تعبدون", "ولا أنتم عابدون ما أعبد", "ولا أنا عابد ما عبدتم", "ولا أنتم عابدون ما أعبد"],
      answer: "لا أعبد ما تعبدون"
    },
    {
      question: "أكمل: (إذا جاء نصر الله والفتح)",
      options: ["ورأيت الناس يدخلون في دين الله أفواجا", "فسبح بحمد ربك واستغفره", "إنه كان توابا", "وما توفيقي إلا بالله"],
      answer: "ورأيت الناس يدخلون في دين الله أفواجا"
    },
    {
      question: "أكمل: (تبت يدا أبي لهب وتب)",
      options: ["ما أغنى عنه ماله وما كسب", "سيصلى ناراً ذات لهب", "وامرأته حمالة الحطب", "في جيدها حبل من مسد"],
      answer: "ما أغنى عنه ماله وما كسب"
    },
    {
      question: "أكمل: (قل هو الله أحد)",
      options: ["الله الصمد", "لم يلد ولم يولد", "ولم يكن له كفواً أحد", "سبح اسم ربك الأعلى"],
      answer: "الله الصمد"
    },
    {
      question: "أكمل: (قل أعوذ برب الفلق)",
      options: ["من شر ما خلق", "ومن شر غاسق إذا وقب", "ومن شر النفاثات في العقد", "ومن شر حاسد إذا حسد"],
      answer: "من شر ما خلق"
    },
    {
      question: "أكمل: (قل أعوذ برب الناس)",
      options: ["ملك الناس", "إله الناس", "من شر الوسواس الخناس", "الذي يوسوس في صدور الناس"],
      answer: "ملك الناس"
    }
    
  ];
  //  دالة لخلط ترتيب العناصر داخل مصفوفة
function shuffleArray(array) {
  return array
    .map(value => ({ value, sort: Math.random() })) // إضافة قيمة عشوائية مؤقتة
    .sort((a, b) => a.sort - b.sort)                // ترتيب بناءً على الرقم العشوائي
    .map(({ value }) => value);                     // استرجاع القيم الأصلية بعد الترتيب
}


//  توليد الأسئلة في الصفحة
function generateQuiz() {
  const quizContainer = document.getElementById("quizContainer"); // الحصول على الحاوية التي ستوضع فيها الأسئلة
  quizContainer.innerHTML = ""; // تفريغ محتوى الحاوية إذا كانت تحتوي على أسئلة سابقة
quizQuestions.forEach((q, index) => {
  const questionDiv = document.createElement("div");
  questionDiv.classList.add("quiz-question");

  const questionTitle = document.createElement("h4");
  questionTitle.textContent = `${index + 1}. ${q.question}`;
  questionDiv.appendChild(questionTitle);

  const shuffledOptions = shuffleArray(q.options);

  shuffledOptions.forEach(option => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `question${index}`;
    input.value = option;

    label.appendChild(input);
    label.appendChild(document.createTextNode(` ${option}`));
    questionDiv.appendChild(label);
  });

  quizContainer.appendChild(questionDiv);
});

}
//  تصحيح الإجابات
function submitQuiz() {
  let score = 0;

  quizQuestions.forEach((q, index) => {
    const selected = document.querySelector(`input[name="question${index}"]:checked`);
    const options = document.querySelectorAll(`input[name="question${index}"]`);

    options.forEach(opt => {
      const label = opt.parentElement;
      label.classList.remove("correct", "incorrect");

      if (opt.value === q.answer) {
        label.classList.add("correct");
      } else if (opt.checked && opt.value !== q.answer) {
        label.classList.add("incorrect");
      }
    });

    if (selected && selected.value === q.answer) score++;
  });

  const result = document.getElementById("quizResult");
  result.textContent = `✔️ نتيجتك: ${score} من ${quizQuestions.length}`;
}


//  تحميل الأسئلة عند فتح القسم
document.addEventListener("DOMContentLoaded", () => {
  generateQuiz(); // توليد أسئلة الاختبار تلقائيًا عند تحميل الصفحة
});

function renderEvaluationForm(name, index) {
  const container = document.getElementById("reciterEvaluationCard");

  const questions = [
    "يلتزم المقرئ بمواعيد الجلسات.",
    "يشرح المفاهيم بوضوح وبأسلوب مبسط.",
    "يتفاعل مع الطالب بشكل إيجابي.",
    "يشجع الطالب ويعطيه ملاحظات بناءة.",
    "يُظهر سعة صدر واستماع جيد.",
    "يتابع مستوى الطالب بشكل دوري.",
    "يستخدم أساليب مناسبة لتحفيظ الآيات.",
    "يحترم الطالب ويعامله بأدب."
  ];

  const scaleOptions = [
    "أوافق بشدة",
    "أوافق",
    "محايد",
    "لا أوافق",
    "لا أوافق بشدة"
  ];

  let formHTML = `<div class="evaluation-card"><h3>${name}</h3>`;

  questions.forEach((q, i) => {
    formHTML += `<label>${q}</label><select id="q${i}-${index}">`;
    scaleOptions.forEach(opt => {
      formHTML += `<option value="${opt}">${opt}</option>`;
    });
    formHTML += `</select>`;
  });

  formHTML += `
    <br><br>
    <button class="submit-button" onclick="submitReciterEvaluation('${name}', ${index})">إرسال التقييم</button>
    </div>
  `;

  container.innerHTML = formHTML;
}
async function renderReciterRatingList() {
  const container = document.getElementById("reciterRatingList");
  if (!container) return;

  // حقل البحث + الجدول
  container.innerHTML = `
    <div style="margin-bottom: 10px;">
      <input type="text" id="searchReciterInput" placeholder=" ابحث عن مقرئ..." class="search-box" />
    </div>
    <table class="reciter-simple-table" id="reciterRatingTable"></table>
  `;

  const table = document.getElementById("reciterRatingTable");
  const searchInput = document.getElementById("searchReciterInput");

  if (!table || !searchInput) return;

  // ترتيب أبجدي
  const sortedReciters = [...recitersData].sort((a, b) => a.name.localeCompare(b.name, 'ar'));

  // عرض القائمة
  function displayList(filter = "") {
    table.innerHTML = "";
    sortedReciters
      .filter(r => r.name.includes(filter))
      .forEach((reciter, index) => {
        const row = document.createElement("tr");
        row.style.cursor = "pointer";
        row.innerHTML = `<td style="padding: 10px; font-weight: bold; font-size: 1em;">${index + 1}. ${reciter.name}</td>`;
        row.onclick = () => renderEvaluationForm(reciter.name, index);
        table.appendChild(row);
      });
  }

  // استدعاء أولي
  displayList();

  // عند الكتابة في البحث
  searchInput.addEventListener("input", (e) => {
    const filter = e.target.value.trim();
    displayList(filter);
  });
}


async function submitReciterEvaluation(name, index) {
  const student_id = localStorage.getItem("user_id");
  const reciter = recitersData.find(r => r.name === name);
  const reciter_id = reciter?.id;

  if (!student_id || !reciter_id) {
    alert(" لا يمكن حفظ التقييم. تأكد من تسجيل الدخول واختيار مقرئ صحيح.");
    return;
  }

  const scaleMap = {
    "أوافق بشدة": "5",
    "أوافق": "4",
    "محايد": "3",
    "لا أوافق": "2",
    "لا أوافق بشدة": "1"
  };

  const respect = scaleMap[document.getElementById(`q0-${index}`)?.value] || null;
  const timing = scaleMap[document.getElementById(`q1-${index}`)?.value] || null;
  const comfort = scaleMap[document.getElementById(`q2-${index}`)?.value] || null;
  const tips = scaleMap[document.getElementById(`q3-${index}`)?.value] || null;
  const listening = scaleMap[document.getElementById(`q4-${index}`)?.value] || null;

  if (!respect || !timing || !comfort || !tips || !listening) {
    alert(" الرجاء الإجابة على جميع الأسئلة.");
    return;
  }

  const payload = {
    student_id,
    reciter_id,
    respect,
    timing,
    comfort,
    tips,
    listening
  };

  try {
    const { data: existing, error: fetchError } = await supabase
      .from("ratings")
      .select("id")
      .eq("student_id", student_id)
      .eq("reciter_id", reciter_id)
      .maybeSingle();

    let result;
    if (fetchError) throw fetchError;

    if (existing) {
      result = await supabase
        .from("ratings")
        .update(payload)
        .eq("id", existing.id);
    } else {
      result = await supabase
        .from("ratings")
        .insert([payload]);
    }

    if (result.error) throw result.error;

    alert("تم حفظ تقييمك بنجاح.");
  } catch (error) {
    console.error(" فشل في حفظ التقييم:", error.message);
    alert(" لم يتم حفظ التقييم. حدث خطأ غير متوقع.");
  }
}


//  تعريف المتغيرات العامة مرة واحدة فقط
let recitersData = [];
let selectedReciter = null;
let selectedTime = null;

// جلب المقرئين من Supabase وتحديث الواجهات
async function fetchRecitersFromSupabase() {
  try {
    const { data, error } = await supabase
      .from("users")
.select("id, full_name, ijaza_url")
      .eq("role", "reciter");

    if (error) throw error;

    recitersData = data.map(reciter => ({
      id: reciter.id,
      name:reciter.full_name
,
      info: typeof reciter.ijaza_url === "string" && reciter.ijaza_url.length > 0
        ? reciter.ijaza_url
        : "بدون معلومات إضافية",
      times: []
    }));

    await showReciterList();
    await renderReciterRatingList();

  } catch (err) {
    console.error(" فشل في تحميل المقرئين:", err.message);
    alert(" تعذر تحميل قائمة المقرئين.");
  }
}

//  عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", async () => {
  fetchRecitersFromSupabase();

  const userId = localStorage.getItem("user_id");
  if (!userId) return;

  try {
    const { data, error } = await supabase
      .from("users")
      .select("full_name")
      .eq("id", userId)
      .maybeSingle();

    if (error) throw error;

    const fullName = data?.full_name || "";
    const nameParts = fullName.trim().split(" ");
    const displayName = nameParts.slice(0, 2).join(" ") || "اسم غير متاح";

    const nameDisplay = document.getElementById("usernameDisplay");
    if (nameDisplay) nameDisplay.textContent = displayName;

  } catch (err) {
    console.error(" فشل في تحميل اسم المستخدم:", err.message);
  }
});

let studentChannel;

document.addEventListener("DOMContentLoaded", async () => {
  const userId = localStorage.getItem("user_id");

  studentChannel = supabase
    .channel("student-chat")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `or(sender_id.eq.${userId},receiver_id.eq.${userId})`
      },
      payload => {
        console.log(" رسالة جديدة:", payload.new);
        renderStudentChat();
      }
    )
    .subscribe();
});
async function renderStudentChat() {
  const sender_id = localStorage.getItem("user_id");
  const receiver_id = selectedReciter?.id;
  if (!sender_id || !receiver_id) return;

  const { data: messages, error } = await supabase
    .from("messages")
    .select("*")
    .or(`sender_id.eq.${sender_id},receiver_id.eq.${sender_id}`)
    .order("timestamp", { ascending: true });

  if (error) {
    console.error(" فشل تحميل المحادثة:", error.message);
    return;
  }

  const filtered = messages.filter(msg =>
    (msg.sender_id === sender_id && msg.receiver_id === receiver_id) ||
    (msg.sender_id === receiver_id && msg.receiver_id === sender_id)
  );

  const container = document.getElementById("chatMessages");
  container.innerHTML = "";

  filtered.forEach(msg => {
    const div = document.createElement("div");
    div.className = msg.sender_id === sender_id ? "sent" : "received";

    // تحويل الوقت للتنسيق المحلي (12 ساعة)
    const time = new Date(msg.timestamp).toLocaleTimeString("ar-EG", {
      hour: "2-digit",
      minute: "2-digit"
    });

    div.innerHTML = `
      <p>${msg.message}</p>
      <span class="msg-time">${time}</span>
    `;

    container.appendChild(div);
  });

  container.scrollTop = container.scrollHeight;

  //  تحديث الرسائل الغير مقروءة إلى "seen"
  await supabase
    .from("messages")
    .update({ seen: true })
    .eq("receiver_id", sender_id)
    .eq("sender_id", receiver_id)
    .eq("seen", false);
}



function appendMessageToChat(msg, isSent) {
  const chatBox = document.getElementById("reciterChat");
  if (!chatBox) return;

  const div = document.createElement("div");
  div.className = "chat-message " + (isSent ? "sent" : "received");
  div.innerHTML = `
    <div class="message-text">${msg.message}</div>
  `;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}



async function updateUnreadCount() {
  const reciterId = localStorage.getItem("user_id");
  const studentId = selectedStudent?.id;

  if (!studentId) return;

  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("receiver_id", reciterId)
    .eq("sender_id", studentId)
    .eq("seen", false);

  const count = document.querySelector(`[data-student-id="${studentId}"] .unread-count`);
  if (count) {
    count.textContent = data?.length > 0 ? data.length : "";
  }
}
function subscribeToMessages(reciterId, studentId) {
  if (!reciterId || !studentId) return;

  // إلغاء الاشتراك السابق إن وجد
  if (window.chatChannel) {
    supabase.removeChannel(window.chatChannel);
    window.chatChannel = null;
  }

  // اشتراك جديد
  window.chatChannel = supabase
    .channel(`chat-${reciterId}-${studentId}`)
    .on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: `or(sender_id.eq.${studentId},sender_id.eq.${reciterId})`
    }, (payload) => {
      const msg = payload.new;
      const currentUserId = localStorage.getItem("user_id");

      const isFromOrToMe =
        (msg.sender_id === reciterId && msg.receiver_id === currentUserId) ||
        (msg.sender_id === currentUserId && msg.receiver_id === reciterId);

      if (isFromOrToMe) {
        loadReciterChat(reciterId);
      }
    })
    .subscribe((status) => {
      console.log(" اشتراك فوري (طالب):", status);
    });
}


async function fetchHifzFromSupabase() {
  const currentStudentId = localStorage.getItem("user_id");
  const checkboxes = document.querySelectorAll('#hifzTable input[type="checkbox"]');

  if (!currentStudentId || checkboxes.length === 0) {
    console.warn("⚠️ لا يوجد معرف طالب أو خانات حفظ لعرضها.");
    return;
  }

  try {
    //  جلب السجلات العامة + الشخصية
    const { data: hifzData, error } = await supabase
      .from("hifz_tables")
      .select("*")
      .or(`user_id.eq.${currentStudentId},is_global.eq.true`);

    if (error) throw error;

    for (const cb of checkboxes) {
      const surah = cb.dataset.surah?.trim();
      const range = cb.dataset.range?.trim();

      //  الأولوية لحالة الطالب
      const personal = hifzData.find(row =>
        row.user_id === currentStudentId &&
        row.surah_name.trim() === surah &&
        row.ayah_range.trim() === range
      );

      if (personal) {
        cb.checked = personal.memorized;
      } else {
        //  إذا لم يكن للطالب سجل لكن يوجد سجل عام – نُنشئ نسخة خاصة للطالب
        const global = hifzData.find(row =>
          row.is_global === true &&
          row.surah_name.trim() === surah &&
          row.ayah_range.trim() === range
        );

        if (global) {
          await supabase.from("hifz_tables").insert([{
            user_id: currentStudentId,
            surah_name: surah,
            ayah_range: range,
            memorized: false
          }]);
          cb.checked = false;
        }
      }
    }

    updateProgressBar();
  } catch (err) {
    console.error(" خطأ أثناء تحميل/تهيئة الحفظ:", err.message);
  }
}



async function sendStudentMessage() {
  const input = document.getElementById("studentMessage");
  const sendBtn = document.getElementById("sendButton");
  const message = input?.value.trim();
  const sender_id = localStorage.getItem("user_id");
  const receiver_id = selectedReciter?.id;

  if (!message || !sender_id || !receiver_id) return;

  //  منع الإرسال المكرر
  if (sendBtn) sendBtn.disabled = true;

  try {
    const { error } = await supabase
      .from("messages")
      .insert([{
        sender_id,
        receiver_id,
        message,
        seen: false
      }]);

    if (error) throw error;

    input.value = ""; //  تفريغ الحقل بعد الإرسال

    //  إعادة تحميل المحادثة بعد إرسال الرسالة
    setTimeout(renderStudentChat, 300);

  } catch (err) {
    console.error(" فشل في إرسال الرسالة:", err.message);
    alert(" لم يتم إرسال الرسالة.");
  } finally {
    if (sendBtn) sendBtn.disabled = false;
  }
}






function addMessageToChat(text, type) {
  const chat = document.getElementById("reciterChat");
  if (!chat) return;

  const messageDiv = document.createElement("div");
  messageDiv.className = `chat-message ${type}`;
  messageDiv.innerHTML = `
    ${text}
    <div class="chat-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
  `;
  chat.appendChild(messageDiv);
  chat.scrollTop = chat.scrollHeight;
}





async function loadReciterChat(otherUserId) {
  const currentUserId = localStorage.getItem("user_id");
  const chat = document.getElementById("reciterChat");

  if (!otherUserId || !currentUserId || !chat) return;

  try {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .or(`and(sender_id.eq.${currentUserId},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${currentUserId})`)
      .order("timestamp", { ascending: true });

    if (error) throw error;

    chat.innerHTML = "";

    data.forEach(msg => {
      const msgDiv = document.createElement("div");
      msgDiv.className = `chat-message ${msg.sender_id === currentUserId ? "sent" : "received"}`;
      msgDiv.innerHTML = `
        ${msg.message}      `;
      chat.appendChild(msgDiv);
    });

    chat.scrollTop = chat.scrollHeight;

    // تحديث الرسائل إلى "مقروءة"
    await supabase
      .from("messages")
      .update({ seen: true })
      .eq("sender_id", otherUserId)
      .eq("receiver_id", currentUserId)
      .eq("seen", false);

    // تحديث قائمة المقرئين
    if (typeof fetchRecitersFromSupabase === "function") {
      fetchRecitersFromSupabase();
    }

  } catch (err) {
    console.error(" فشل في تحميل المحادثة:", err.message);
  }
}




document.addEventListener("DOMContentLoaded", () => {
  showReciterList();

  const input = document.getElementById("studentMessage");
  if (input) {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
      }
    });
  }

  setInterval(() => {
    if (selectedReciter) {
      loadReciterChat(selectedReciter.id);
    }
  }, 3000);
});




async function getUnreadMessagesFromReciter(reciterId) {
  try {
    const studentId = localStorage.getItem("user_id");
    if (!studentId || !reciterId) return 0;

    const { data, error } = await supabase
      .from("messages")
      .select("id")
      .eq("sender_id", reciterId)
      .eq("receiver_id", studentId)
      .eq("seen", false);

    if (error) throw error;
    return data.length;
  } catch (err) {
    console.error(` فشل بجلب الرسائل من المقرئ ${reciterId}:`, err.message);
    return 0;
  }
}


{
document.addEventListener("DOMContentLoaded", () => {
  showReciterList();

  const input = document.getElementById("studentMessage");
  if (input) {
    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        sendStudentMessage();
      }
    });
  }
});}






async function showReciterList() {
  const list = document.getElementById("reciterList");
  if (!list) return;

  const studentId = localStorage.getItem("user_id");
  const sortedReciters = [...recitersData].sort((a, b) => a.name.localeCompare(b.name, 'ar'));

  // إضافة حقل البحث + جدول الأسماء
  list.innerHTML = `
    <input type="text" id="reciterSearchInput" placeholder=" ابحث عن مقرئ..." class="search-box" />
    <table class="reciter-simple-table">
      <tbody id="reciterTableBody"></tbody>
    </table>
  `;

  const tbody = document.getElementById("reciterTableBody");
  const searchInput = document.getElementById("reciterSearchInput");

  function renderList(filter = "") {
    tbody.innerHTML = "";
    let index = 1;

    for (const reciter of sortedReciters) {
      if (!reciter.name.includes(filter)) continue;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td style="width: 40px;">${index++}</td>
        <td style="cursor: pointer;"><strong>${reciter.name}</strong></td>
      `;
      row.onclick = () => showReciterDetails(reciter.id);
      tbody.appendChild(row);
    }
  }

  renderList();

  // تشغيل البحث
  searchInput.addEventListener("input", () => {
    const filter = searchInput.value.trim();
    renderList(filter);
  });
}


async function showReciterDetails(id) {
  //  جلب بيانات المقرئ كاملة من جدول users
  const { data: reciter, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !reciter) {
    alert(" تعذر تحميل بيانات المقرئ.");
    return;
  }

  selectedReciter = reciter;

  const listDiv = document.getElementById("reciterList");
  const detailDiv = document.getElementById("reciterDetails");
  const nameEl = document.getElementById("reciterName");
  const infoEl = document.getElementById("reciterInfo");
  const chatDiv = document.getElementById("reciterChat");
  const timesTable = document.getElementById("timesTable");

  if (listDiv) listDiv.style.display = "none";
  if (detailDiv) detailDiv.style.display = "block";
  if (chatDiv) chatDiv.innerHTML = "";
  if (timesTable) timesTable.innerHTML = "";

  if (nameEl) nameEl.textContent = reciter.full_name;

  // عرض البريد، تاريخ الميلاد، التقييم، السيرة، الإجازة
  let detailsHTML = "";

  const birth = reciter.birth_date?.split("T")[0] || "غير محدد";
  detailsHTML += `<p><strong> البريد:</strong> ${reciter.email}</p>`;
  detailsHTML += `<p><strong> تاريخ الميلاد:</strong> ${birth}</p>`;

  try {
    const { data: ratings, error: ratingErr } = await supabase
      .from("ratings")
      .select("respect, timing, comfort, tips, listening")
      .eq("reciter_id", reciter.id);

    if (ratingErr) throw ratingErr;

   if (ratings.length > 0) {
  const scores = ratings.flatMap(r => [
    Number(r.respect),
    Number(r.timing),
    Number(r.comfort),
    Number(r.tips),
    Number(r.listening)
  ].filter(v => !isNaN(v)));

  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const starsCount = Math.round((avg / 40) * 5);
  const stars = "★".repeat(starsCount) + "☆".repeat(5 - starsCount);

  detailsHTML += `
    <p><strong> تقييم الطلاب:</strong>
      <span style="
        display: inline-block;
        padding: 4px 10px;
        background: linear-gradient(to right, #eeeeee, #dddddd);
        border-radius: 8px;
        font-size: 1.3em;
        color: gold;
        letter-spacing: 2px;
      ">
        ${stars}
      </span>
    </p>
  `;
} else {
  detailsHTML += `<p><strong> تقييم الطلاب:</strong> لا يوجد تقييم بعد.</p>`;
}

  } catch (err) {
    detailsHTML += `<p><strong>تقييم الطلاب:</strong> تعذر التحميل.</p>`;
  }


  if (reciter.ijaza_url) {
    detailsHTML += `<p><strong> رابط الإجازة:</strong> <a href="${reciter.ijaza_url}" target="_blank" style="color: blue;">عرض الإجازة</a></p>`;
  }

  if (infoEl) infoEl.innerHTML = detailsHTML;

  // ✅ تحميل جدول التوافر
  const allDays = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
  try {
    const { data: availabilities, error } = await supabase
      .from("availability")
      .select("*")
      .eq("reciter_id", id);

    if (error) throw error;

    allDays.forEach(day => {
      const daySlots = availabilities.filter(a => a.day === day && a.status === "متاح");
      if (daySlots.length > 0) {
        daySlots.forEach(slot => {
         const row = document.createElement("tr");
row.innerHTML = `
  <td>${day}</td>
  <td>${slot.from_time.slice(0, 5)} - ${slot.to_time.slice(0, 5)}</td>
  <td>متاح</td>
  <td><button class="btn" onclick="requestSession('${day}', '${slot.from_time} - ${slot.to_time}')">طلب</button></td>
`;

          timesTable.appendChild(row);
        });
      } else {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${day}</td>
          <td>—</td>
          <td>مشغول</td>
          <td>—</td>
        `;
        timesTable.appendChild(row);
      }
    });

    // تحميل المحادثة
    loadReciterChat(reciter.id);

    //  الاشتراك الفوري لتحديث المحادثة
    if (window.chatSubscription) {
      supabase.removeChannel(window.chatSubscription);
    }

    window.chatSubscription = supabase
      .channel('chat_' + reciter.id)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'messages',
        filter: `or(sender_id.eq.${reciter.id},receiver_id.eq.${reciter.id})`
      }, payload => {
        const { sender_id, receiver_id } = payload.new;
        const currentUserId = localStorage.getItem("user_id");
        if (
          (sender_id === reciter.id && receiver_id === currentUserId) ||
          (sender_id === currentUserId && receiver_id === reciter.id)
        ) {
          loadReciterChat(reciter.id);
          subscribeToMessages(reciter.id, localStorage.getItem("user_id"));
        }
      })
      .subscribe();

  } catch (err) {
    console.error(" خطأ في تحميل جدول التوافر:", err.message);
    alert(" تعذر تحميل جدول المواعيد للمقرئ.");
  }
}





//  الرجوع من صفحة التفاصيل إلى القائمة
function goBackToList() {
  const listDiv = document.getElementById("reciterList");
  const detailDiv = document.getElementById("reciterDetails");
  const sessionDiv = document.getElementById("sessionRequest");
  const chatDiv = document.getElementById("reciterChat");

  if (detailDiv) detailDiv.style.display = "none";
  if (listDiv) listDiv.style.display = "flex";
  if (sessionDiv) sessionDiv.style.display = "none";
  if (chatDiv) chatDiv.innerHTML = "";

  selectedReciter = null;
  selectedTime = null;
}


window.requestSession = function(day, time) {
  selectedTime = { day, time };

  const confirmBox = document.getElementById("sessionRequest");
  if (confirmBox) {
    confirmBox.style.display = "block";
    confirmBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }
};


window.confirmSession = async function () {
  const studentId = localStorage.getItem("user_id");
  const reciterId = selectedReciter?.id;
  const { day, time } = selectedTime || {};

  if (!studentId || !reciterId || !day || !time) {
    alert(" تأكد من اختيار اليوم والوقت والمقرئ قبل التأكيد");
    return;
  }

  const message = `📅 طلب جلسة يوم ${day} الساعة ${time}`;

  try {
    //  التأكد من عدم وجود رسالة مكررة لنفس الجلسة
    const { data: existing, error: checkError } = await supabase
      .from("messages")
      .select("id")
      .eq("sender_id", studentId)
      .eq("receiver_id", reciterId)
      .eq("message", message)
      .maybeSingle();

    if (checkError) throw checkError;

    if (existing) {
      alert(" لقد طلبت هذه الجلسة مسبقًا.");
      return;
    }

    //  إرسال الرسالة
    const { error } = await supabase.from("messages").insert([{
      sender_id: studentId,
      receiver_id: reciterId,
      message,
      seen: false,
      timestamp: new Date().toISOString()
    }]);

    if (error) throw error;

    selectedTime = null;
    document.getElementById("sessionRequest").style.display = "none";
    document.getElementById("reciterChat").scrollTop = document.getElementById("reciterChat").scrollHeight;

    await loadReciterChat(reciterId);

    alert(" تم تأكيد طلب الجلسة بنجاح.");
  } catch (err) {
    console.error(" فشل في تأكيد الجلسة:", err.message);
    alert(" لم يتم إرسال الطلب.");
  }
};


function cancelSession() {
  selectedTime = null;
  const sessionDiv = document.getElementById("sessionRequest");
  if (sessionDiv) sessionDiv.style.display = "none";
}



document.addEventListener("DOMContentLoaded", () => {
  if (typeof fetchHifzFromSupabase === "function") {
    fetchHifzFromSupabase(); // تحميل بيانات الحفظ من Supabase عند جاهزية الصفحة
  } else {
    console.warn(" الدالة fetchHifzFromSupabase غير معرّفة.");
  }
});


document.addEventListener("DOMContentLoaded", () => {
  setTimeout(showStudentLevel, 1000);
});



// تأكيد الربط اليدوي لكل الدوال اللي بتستخدمها HTML
window.toggleSection = toggleSection;
window.fetchRecitersFromSupabase = fetchRecitersFromSupabase;
window.renderReciterRatingList = renderReciterRatingList;

window.logout = logout;
window.submitQuiz = submitQuiz;
window.generateAudioTable = generateAudioTable;
window.confirmSession = confirmSession;
window.cancelSession = cancelSession;
window.sendStudentMessage = sendStudentMessage;
window.goBackToList = goBackToList;
window.submitReciterEvaluation = submitReciterEvaluation;
window.loadReciterChat = loadReciterChat;
window.renderEvaluationForm = renderEvaluationForm;
window.playAudio = playAudio;
window.uploadNewProfilePic = uploadNewProfilePic;
window.removeProfilePic = removeProfilePic;
window.toggleSection = toggleSection;
window.renderGlobalAudioTable = renderGlobalAudioTable;


