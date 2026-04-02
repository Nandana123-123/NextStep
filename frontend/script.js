const colleges = [
    {
        name: "JSS Science and Technology University",
        course: "BE",
        city: "Mysore",
        website: "https://jssstuniv.in"
    },
    {
        name: "GSSS Institute of Engineering",
        course: "BE",
        city: "Mysore",
        website: "https://gsss.edu.in"
    },
    {
        name: "MIT Manipal",
        course: "BE",
        city: "Manipal",
        website: "https://manipal.edu"
    }
];

function searchColleges() {
    const course = document.getElementById("course").value.toLowerCase();
    const city = document.getElementById("city").value.toLowerCase();

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    const filtered = colleges.filter(c =>
        c.course.toLowerCase().includes(course) &&
        c.city.toLowerCase().includes(city)
    );

    if (filtered.length === 0) {
        resultsDiv.innerHTML = "<p>No colleges found 😢</p>";
        return;
    }

    filtered.forEach(college => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <h3>${college.name}</h3>
            <p>${college.city}</p>
        `;
        div.onclick = () => {
            window.open(college.website, "_blank");
        };
        resultsDiv.appendChild(div);
    });
}