// lesson buttons

const loadLessons =() =>{
    fetch ("https://openapi.programming-hero.com/api/levels/all")
    .then(res=> res.json())
    .then((json) => displayLesson(json.data));
};
const removeActive = () =>{
    const lessonBtns = document.querySelectorAll(".lesson-btn");
    lessonBtns.forEach((btn) => btn.classList.remove("active"));
}

const loadLevelWord = (id) =>{
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then(res => res.json())
    .then((data) => {
        removeActive();
        const clickBtn = document.getElementById(`lesson-btn-${id}`)
        clickBtn.classList.add("active");
        displayLevelWord(data.data)
    });
};
const loadWordDetail = async(id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data);
};
const displayWordDetails = (word) =>{
    console.log(word);
    const detailsBox = document.getElementById("details-container")
    detailsBox.innerHTML = "hi"
    document.getElementById("my_modal_5").showModal()
};
const displayLevelWord = (words) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = "";

    if(words.length == 0){
        wordContainer.innerHTML = `
        <div class="text-center col-span-full rounded-xl space-y-6 py-10 font-bangla">
            <img class="mx-auto" src="./assets/alert-error.png" alt="">
            <p class="text-sm font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="text-3xl font-bold">নেক্সট Lesson এ যান</h2>
        </div>
        `;
        return;
    }

    // {
    // "id": 80,
    // "level": 1,
    // "word": "Run",
    // "meaning": "দৌড়ানো",
    // "pronunciation": "রান"
    // }

    words.forEach((word) => {
        console.log(word);

        const card = document.createElement("div");
        card.innerHTML = `
        <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-5">
            <h2 class="font-bold text-2xl">${word.word ? word.word :"শব্দ পাওয়া যায়নি"}</h2>
            <p class="font-semibold">Meaning /Pronounciation</p>
            <div class="font-medium font-bangla text-2xl">"${word.meaning? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronounciation? word.pronounciation : "pronounciation পাওয়া যায়নি"}"</div>
            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-sky-100"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-sky-100"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `;
        wordContainer.append(card);
    });
}

const displayLesson = (lessons) =>{
    // 1. get container & empty
    const levelContainer = document.getElementById("level-container")
    levelContainer.innerHTML = "";
    // 2. get into every lessons
    for(let lesson of lessons){
        console.log(lesson);
        //  3. create element
        const btndiv = document.createElement("div")
        btndiv.innerHTML =
                            `<button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" href="" class="btn btn-outline btn-primary lesson-btn">
                            <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no} 
                            </button>`;
    // append into container
    levelContainer.append(btndiv);
   
    };   
};
loadLessons();




// 