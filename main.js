
let tasks = [];



function addTask() {

    let input =
        document.getElementById("taskInput");


    if (input.value != "") {


        tasks.push(input.value);


        input.value = "";


        showTasks();


    }

}



function showTasks() {

    let list =
        document.getElementById("taskList");


    list.innerHTML = "";


    tasks.forEach(task => {


        list.innerHTML +=

            `<div class="task">

${task}

</div>`;


    });

}



function goQuiz() {


    document
        .getElementById("addCard")
        .classList.add("hidden");


    document
        .getElementById("quizCard")
        .classList.remove("hidden");


}



function showResult() {


    let bad = 0, medium = 0, good = 0;


    document
        .querySelectorAll("input:checked")
        .forEach(el => {


            if (el.value == "bad")

                bad++;


            else if (el.value == "medium")

                medium++;


            else

                good++;


        });


    let level;


    if (bad >= 2)

        level = "Easy";


    else if (medium >= 2)

        level = "Medium";


    else

        level = "Hard";



    document
        .getElementById("quizCard")
        .classList.add("hidden");


    document
        .getElementById("resultCard")
        .classList.remove("hidden");



    let result =
        document.getElementById("result");


    result.innerHTML = "";


    tasks.forEach(task => {


        result.innerHTML +=

            `<div class="task">

${level} :

${task}

</div>`;


    });


}



function restart() {


    location.reload();


}
