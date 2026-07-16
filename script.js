const user = [
    {
        name: "John Smith",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        bio: "Frontend Developer passionate about React and UI design."
    },
    {
        name: "Emma Watson",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        bio: "Backend Developer specializing in Node.js and Express."
    },
    {
        name: "David Miller",
        image: "https://randomuser.me/api/portraits/men/55.jpg",
        bio: "Machine Learning Engineer exploring AI solutions."
    },
    {
        name: "Sophia Brown",
        image: "https://randomuser.me/api/portraits/women/62.jpg",
        bio: "UI/UX Designer creating clean and intuitive interfaces."
    },
    {
        name: "Michael Lee",
        image: "https://randomuser.me/api/portraits/men/76.jpg",
        bio: "Java Developer building scalable enterprise applications."
    },
    {
        name: "Olivia Taylor",
        image: "https://randomuser.me/api/portraits/women/21.jpg",
        bio: "Cloud Engineer experienced with AWS and Docker."
    },
    {
        name: "Daniel Wilson",
        image: "https://randomuser.me/api/portraits/men/18.jpg",
        bio: "Cybersecurity Analyst focused on network security."
    },
    {
        name: "Ava Martinez",
        image: "https://randomuser.me/api/portraits/women/37.jpg",
        bio: "Data Scientist turning data into actionable insights."
    },
    {
        name: "James Anderson",
        image: "https://randomuser.me/api/portraits/men/90.jpg",
        bio: "Android Developer building modern mobile applications."
    },
    {
        name: "Isabella Thomas",
        image: "https://randomuser.me/api/portraits/women/56.jpg",
        bio: "Product Manager leading agile software teams."
    },
    {
        name: "Ethan Harris",
        image: "https://randomuser.me/api/portraits/men/48.jpg",
        bio: "DevOps Engineer automating deployment pipelines."
    },
    {
        name: "Mia Clark",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        bio: "Graphic Designer with a passion for branding."
    },
    {
        name: "Benjamin Lewis",
        image: "https://randomuser.me/api/portraits/men/12.jpg",
        bio: "Blockchain Developer creating decentralized applications."
    },
    {
        name: "Charlotte Hall",
        image: "https://randomuser.me/api/portraits/women/12.jpg",
        bio: "Full Stack Developer working with MERN technologies."
    },
    {
        name: "Lucas Walker",
        image: "https://randomuser.me/api/portraits/men/66.jpg",
        bio: "Software Engineer who enjoys solving complex problems."
    }
];
const usersContainer = document.querySelector("#users");
function showUsers(arr){
    // Clear previous users
    usersContainer.innerHTML = "";
    if(arr.length == 0){
        let msg = document.createElement("h2");
        msg.textContent = "No users found"; 
        usersContainer.appendChild(msg);
        return;
    }
    arr.forEach((user) => {

        // Card
        const card = document.createElement("div");
        card.classList.add("card");

        // Image
        const img = document.createElement("img");
        img.src = user.image;
        img.alt = user.name;

        // Info Container
        const info = document.createElement("div");
        info.classList.add("info");

        // Name
        const name = document.createElement("h3");
        name.textContent = user.name;

        // Bio
        const bio = document.createElement("p");
        bio.textContent = user.bio;

        // Append elements
        info.appendChild(name);
        info.appendChild(bio);

        card.appendChild(img);
        card.appendChild(info);

        usersContainer.appendChild(card);
    });
}
showUsers(user);
let timeout;
const inp = document.querySelector(".inp");
inp.addEventListener("input", function(){
    // let noUser = document.createElement("h3");
    clearTimeout(timeout);
    timeout = setTimeout(() => {
    let newUser = user.filter((user)=>{
        return user.name.trim().toLowerCase().includes(inp.value.trim().toLowerCase());
    })
    showUsers(newUser);
    },500);
});