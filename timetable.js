function generateTimetable(){

    let sub1 =
        document.getElementById("subject1").value;

    let sub2 =
        document.getElementById("subject2").value;

    let hours =
        parseInt(document.getElementById("hours").value);

    if(!hours){

        document.getElementById("output").innerHTML =
        "<p>⚠ Please enter study hours.</p>";

        return;
    }

    let sub1Hours;
    let sub2Hours;

    // AI Logic

    if(sub1 === "Data Structures and Design" ||
       sub1 === "Python for Data Science"){

        sub1Hours = Math.ceil(hours * 0.6);
        sub2Hours = hours - sub1Hours;

    }else{

        sub1Hours = Math.floor(hours * 0.4);
        sub2Hours = hours - sub1Hours;
    }

    document.getElementById("output").innerHTML =

    `
    <h3>Your AI Study Plan 🚀</h3>

    <p>📘 <b>${sub1}</b> → ${sub1Hours} Hours</p>

    <p>📗 <b>${sub2}</b> → ${sub2Hours} Hours</p>

    <hr style="margin:15px 0; border-color:#334155;">

    <p>🤖 AI Recommendation:</p>

    <p>
    Focus more on analytical and coding subjects
    for better academic performance.
    </p>

    <p>✅ Stay consistent and revise daily!</p>
    `;
}