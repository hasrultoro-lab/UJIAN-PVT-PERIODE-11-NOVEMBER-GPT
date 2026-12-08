
import { createClient } from
"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const URL = "sb_publishable_Z7brs090YBr5PlWddCrHuQ__FMYZjv0";
const KEY = "sb_publishable_Z7brs090YBr5PlWddCrHuQ__FMYZjv0";

export function connect(role) {
    return createClient(URL, KEY, {
        auth: {
            storageKey: "jago-english-" + role,
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: false
        }
    });
}

export const PARTS = [
    "Multiple Choice",
    "Sentence Translation",
    "Paragraph Translation"
];

export const ROMAN = ["I", "II", "III"];
export const LETTERS = ["A","B","C","D"];

const MC = [
[
"My father usually _____ his car on Sunday mornings.",
"Ayah saya biasanya mencuci mobilnya setiap Minggu pagi.",
["wash","washes","washed","washing"]
],
[
"We _____ at home yesterday because the weather was bad.",
"Kami berada di rumah kemarin karena cuacanya buruk.",
["are","was","were","have been"]
],
[
"Be quiet! Your little brother _____ right now.",
"Diamlah! Adik laki-lakimu sedang tidur sekarang.",
["is sleeping","sleeps","slept","sleep"]
],
[
"When I was a child, I _____ with my friends after school, but I don't anymore.",
"Ketika saya masih kecil, saya dulu sering bermain dengan teman-teman sepulang sekolah, tetapi sekarang tidak lagi.",
["use to play","used to played","am used to play","used to play"]
],
[
"Sarah _____ her homework yet.",
"Sarah belum menyelesaikan pekerjaan rumahnya.",
["doesn't finish","hasn't finished","isn't finishing","haven't finished"]
],
[
"A: These bags are really heavy.\nB: Don't worry. I _____ you carry them.",
"A: Tas-tas ini sangat berat.\nB: Jangan khawatir. Saya akan membantumu membawanya.",
["helped","helping","will help","will helped"]
],
[
"_____ your sister speak English fluently?",
"Apakah saudara perempuanmu bisa berbicara bahasa Inggris dengan lancar?",
["Can","Does can","Is can","Can does"]
],
[
"We have bought the tickets. We _____ Bali next week.",
"Kami sudah membeli tiketnya. Kami berencana mengunjungi Bali minggu depan.",
["going to visit","is going to visit","are going to visiting","are going to visit"]
],
[
"Where _____ you put my phone last night?",
"Di mana kamu meletakkan ponsel saya tadi malam?",
["do","did","were","have"]
],
[
"My parents _____ usually busy on weekends.",
"Orang tua saya biasanya tidak sibuk pada akhir pekan.",
["is not","do not","are not","does not"]
],
[
"_____ you ever _____ Japanese food?",
"Apakah kamu pernah makan makanan Jepang?",
["Did – eaten","Do – ate","Has – eaten","Have – eaten"]
],
[
"I didn't _____ vegetables when I was younger.",
"Dulu saya tidak biasa makan sayuran ketika masih kecil.",
["use to eat","used to eat","use to ate","used to eating"]
],
[
"Why _____ those students _____ outside the classroom right now?",
"Mengapa siswa-siswa itu sedang berdiri di luar kelas sekarang?",
["do – standing","is – standing","are – standing","are – stand"]
],
[
"I'm sure you _____ a great teacher someday.",
"Saya yakin kamu akan menjadi guru yang hebat suatu hari nanti.",
["will be","will","will being","will are"]
],
[
"_____ Rina going to join the competition next month?",
"Apakah Rina berencana mengikuti perlombaan bulan depan?",
["Does","Is","Will","Has"]
],
[
"When I was three years old, I _____ read or write.",
"Ketika saya berusia tiga tahun, saya belum bisa membaca atau menulis.",
["can't","don't can","couldn't to","couldn't"]
],
[
"How often _____ your mother _____ the kitchen?",
"Seberapa sering ibumu membersihkan dapur?",
["do – clean","does – cleans","does – clean","is – clean"]
],
[
"Kevin didn't _____ to school last Monday.",
"Kevin tidak pergi ke sekolah hari Senin lalu.",
["go","went","goes","going"]
],
[
"They _____ television at the moment. They are doing their homework.",
"Mereka sedang tidak menonton televisi saat ini. Mereka sedang mengerjakan pekerjaan rumah.",
["don't watch","aren't watching","didn't watch","haven't watched"]
],
[
"My uncle _____ sick for three days.",
"Paman saya sudah sakit selama tiga hari.",
["is","was","have been","has been"]
],
[
"My sister _____ very shy, but now she is confident.",
"Saudara perempuan saya dulunya sangat pemalu, tetapi sekarang dia percaya diri.",
["used to being","use to be","used to be","used to was"]
],
[
"Don't worry. I _____ tell anyone your secret. I promise.",
"Jangan khawatir. Saya tidak akan memberi tahu siapa pun tentang rahasiamu. Saya berjanji.",
["don't","won't","didn't","am not"]
],
[
"_____ you ride a bicycle when you were six years old?",
"Apakah kamu bisa mengendarai sepeda ketika berusia enam tahun?",
["Could","Can","Were","Did can"]
],
[
"We have decided to stay at home. We _____ go anywhere this weekend.",
"Kami sudah memutuskan untuk tetap di rumah. Kami tidak berencana pergi ke mana pun akhir pekan ini.",
["don't going to","isn't going to","aren't going to","aren't going"]
],
[
"Water _____ at 100 degrees Celsius under normal atmospheric pressure.",
"Air mendidih pada suhu 100 derajat Celsius dalam tekanan atmosfer normal.",
["boil","boiling","boiled","boils"]
],
[
"My mother _____ me a new pair of shoes two days ago.",
"Ibu saya membelikan saya sepasang sepatu baru dua hari yang lalu.",
["bought","buys","buy","has bought"]
],
[
"Look! The children _____ after a butterfly in the garden.",
"Lihat! Anak-anak sedang mengejar seekor kupu-kupu di taman.",
["run","are running","is running","ran"]
],
[
"This is my third visit to this museum. I _____ here twice before.",
"Ini adalah kunjungan ketiga saya ke museum ini. Saya sudah pernah ke sini dua kali sebelumnya.",
["am","was","has been","have been"]
],
[
"Did your grandfather _____ in this village when he was young?",
"Apakah kakekmu dulu tinggal di desa ini ketika masih muda?",
["used to live","use to lived","use to live","used to lived"]
],
[
"Do you think people _____ on another planet someday?",
"Apakah menurutmu manusia akan tinggal di planet lain suatu hari nanti?",
["will live","will living","will lived","will lives"]
]
];

const SENTENCES = [
"Dia biasanya berjalan kaki ke sekolah, tetapi sekarang dia sedang menunggu bus.",
"Dulu saya sering bermain di taman ini, tetapi tahun lalu saya pindah ke kota lain.",
"Saya bisa memperbaiki sepeda ini. Saya akan membantumu.",
"Kami sudah membeli semua bahan, dan kami berencana membuat kue besok.",
"Kakak perempuan saya sekarang tinggal di Jakarta, tetapi ketika berusia lima tahun, dia belum bisa membaca.",
"Saya membeli buku ini kemarin, tetapi saya belum membacanya.",
"Apakah kamu dulu takut pada kucing?",
"Mengapa mereka tidak mengerjakan tugas mereka sekarang?",
"Saya rasa dia tidak akan datang ke pesta malam ini.",
"Apakah kalian berencana menginap di rumah nenek akhir pekan ini?"
];

const PARAGRAPH =
"Dulu saya sering menghabiskan akhir pekan di rumah. Namun, bulan lalu teman saya mengajak saya pergi ke taman kota. Kami mengambil banyak foto dan membeli makanan. Sejak saat itu, saya sudah mengunjungi taman tersebut tiga kali. Sekarang saya sedang menyiapkan tas karena besok kami berencana pergi ke sana lagi. Saya bisa membawa kamera sendiri. Biasanya kami berangkat pagi agar tidak kepanasan. Saya yakin kami akan menikmati waktu bersama di sana.";

export const QUESTIONS = [
    ...MC.map((q,i)=>({
        id:"M"+(i+1),
        part:0,
        n:i+1,
        text:q[0],
        translation:q[1],
        options:q[2],
        max:1
    })),
    ...SENTENCES.map((q,i)=>({
        id:"S"+(i+1),
        part:1,
        n:i+1,
        text:q,
        max:4
    })),
    {
        id:"P1",
        part:2,
        n:1,
        title:"My Weekend Activities",
        text:PARAGRAPH,
        max:30
    }
];

export const QMAP = Object.fromEntries(
    QUESTIONS.map(q=>[q.id,q])
);

export function esc(value) {
    return String(value ?? "").replace(
        /[&<>"']/g,
        c=>({
            "&":"&amp;",
            "<":"&lt;",
            ">":"&gt;",
            '"':"&quot;",
            "'":"&#39;"
        })[c]
    );
}

export function countAnswers(answers) {
    return QUESTIONS.filter(
        q=>String(answers?.[q.id]||"").trim()
    ).length;
}

export function dateText(value) {
    return new Date(value).toLocaleString("id-ID");
}

export function downloadJSON(filename,data) {
    const url = window.URL.createObjectURL(
        new Blob(
            [JSON.stringify(data,null,2)],
            {type:"application/json"}
        )
    );

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(
        ()=>window.URL.revokeObjectURL(url),
        2000
    );
}

export function answerText(q,value) {
    if(!value) return "Not answered";

    if(q.options) {
        return value+". "+q.options[LETTERS.indexOf(value)];
    }

    return value;
}
